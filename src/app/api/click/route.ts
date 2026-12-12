import { profile } from "@/data/profile";
import { getMongoClient } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number; updatedAt: Date };

const knownIds = new Set(profile.links.map((link) => link.id));

// POST /api/click  body: {"id":"github"}
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = JSON.parse(await request.text()));
  } catch {
    return Response.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  // 등록된 링크의 클릭만 기록합니다.
  if (typeof id !== "string" || !knownIds.has(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  const clientPromise = getMongoClient();
  if (!clientPromise) {
    // .env.local에 MONGODB_URI가 아직 없으면 저장하지 않고 넘어갑니다.
    return Response.json({ saved: false, reason: "MONGODB_URI not set" });
  }

  try {
    const client = await clientPromise;
    await client
      .db("linktree")
      .collection<ClickDoc>("clicks")
      .updateOne(
        { _id: id },
        { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
        { upsert: true },
      );
    return Response.json({ saved: true });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return Response.json({ saved: false }, { status: 500 });
  }
}
