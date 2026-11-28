/* Next.js 가 꼭 필요로 하는 기본 틀입니다.
   쇼핑몰 화면은 public 폴더의 html 파일이 보여주므로, 이 틀은 "페이지 없음" 화면에만 쓰입니다. */

export const metadata = {
  title: "핑크홀릭",
  description: "매일의 나를 조금 더 빛나게, 어른을 위한 감성 잡화",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
