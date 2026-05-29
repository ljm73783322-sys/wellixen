export const metadata = {
  title: "Malrocut Beta",
  description: "Malrocut Windows beta frontend",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
