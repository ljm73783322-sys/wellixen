import http from "node:http";

const port = Number(process.env.PORT || 3000);

const html = `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Malrocut Beta</title>
  </head>
  <body style="font-family: Arial, sans-serif; margin: 40px; line-height: 1.6;">
    <p style="color: #666; font-size: 14px;">Malrocut 0.1.0-beta</p>
    <h1>Malrocut Windows Beta</h1>
    <p>동영상 업로드, 편집 지시, 미리보기, 렌더링 다운로드 흐름을 테스트하는 베타 패키지입니다.</p>
    <p><a href="http://127.0.0.1:8000/api/health" target="_blank" rel="noreferrer">백엔드 상태 확인</a></p>
  </body>
</html>`;

const server = http.createServer((request, response) => {
  response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  response.end(html);
});

server.listen(port, () => {
  console.log(`Frontend URL: http://localhost:${port}`);
});
