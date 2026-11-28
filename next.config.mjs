/* ============================================================
   핑크홀릭 - Next.js 설정

   쇼핑몰 화면(index.html, cart.html …)은 public 폴더에 그대로 있습니다.
   Next.js 가 그 파일들을 그대로 보여주고, 첫 주소(/)는 index.html 로 연결합니다.
   ============================================================ */

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      // 다른 규칙보다 먼저 : 첫 주소(/)를 들어오면 index.html 을 보여줍니다.
      beforeFiles: [
        { source: "/", destination: "/index.html" },
      ],
    };
  },

  async headers() {
    return [
      {
        // 화면(html)은 배포하면 바로 새 내용이 보이도록 매번 확인하게 합니다.
        source: "/:page*.html",
        headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }],
      },
    ];
  },
};

export default nextConfig;
