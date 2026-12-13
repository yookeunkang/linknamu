import { connection } from "next/server";
import { profile } from "@/data/profile";
import { getMongoClient } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number; updatedAt: Date };

const knownIds = new Set(profile.links.map((link) => link.id));

// GET /api/click  →  {"counts":{"github":3,"blog":0,...}}
// 등록된 모든 링크의 클릭 수를 한 번에 돌려줍니다. 기록이 없는 링크는 0입니다.
export async function GET() {
  // 빌드 때 미리 만들어 두지 않고, 요청이 올 때마다 최신 값을 읽습니다.
  await connection();

  const counts: Record<string, number> = Object.fromEntries(
    profile.links.map((link) => [link.id, 0]),
  );

  const clientPromise = getMongoClient();
  if (!clientPromise) {
    return Response.json({ counts });
  }

  try {
    const client = await clientPromise;
    const docs = await client
      .db("linktree")
      .collection<ClickDoc>("clicks")
      .find({ _id: { $in: [...knownIds] } })
      .toArray();
    for (const doc of docs) counts[doc._id] = doc.count;
    return Response.json({ counts }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json({ counts, error: "조회 실패" }, { status: 500 });
  }
}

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
