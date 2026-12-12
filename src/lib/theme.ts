export const THEME_STORAGE_KEY = "theme";

// layout.tsx의 <head>에서 페이지가 그려지기 전에 실행되어,
// 저장된 테마(없으면 OS 설정)를 <html data-theme>에 적용합니다.
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark")t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
