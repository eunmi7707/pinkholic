/* 없는 주소로 들어왔을 때 보여주는 화면 */

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        fontFamily: "'Noto Sans KR', sans-serif",
        color: "#111111",
        background: "#ffffff",
        textAlign: "center",
        padding: 24,
      }}
    >
      <img src="/logo.png" alt="" width={72} height={72} />
      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 34, letterSpacing: "0.42em", paddingLeft: "0.42em", margin: 0 }}>PINKHOLIC</p>
      <p style={{ margin: 0, color: "#6b675f" }}>찾으시는 페이지가 없습니다.</p>
      <a
        href="/"
        style={{ background: "#0a0a0a", color: "#ffffff", padding: "15px 36px", fontSize: 13, letterSpacing: "0.2em", textDecoration: "none" }}
      >
        첫 화면으로
      </a>
    </main>
  );
}
