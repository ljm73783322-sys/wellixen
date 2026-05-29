export default function Home() {
  return (
    <main style={{ fontFamily: "Arial, sans-serif", margin: "40px", lineHeight: 1.6 }}>
      <p style={{ color: "#666", fontSize: "14px" }}>Malrocut 0.1.0-beta</p>
      <h1>Malrocut Windows Beta</h1>
      <p>동영상 업로드, 편집 지시, 미리보기, 렌더링 다운로드 흐름을 테스트하는 베타 패키지입니다.</p>
      <p>
        <a href="http://127.0.0.1:8000/api/health" target="_blank" rel="noreferrer">
          백엔드 상태 확인
        </a>
      </p>
    </main>
  );
}
