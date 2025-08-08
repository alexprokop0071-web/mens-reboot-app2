export const metadata = {
  title: "Мужская Перезагрузка",
  description: "60-дневный путь силы, дисциплины и характера."
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}