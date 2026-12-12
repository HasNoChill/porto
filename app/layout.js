import "./globals.css";

export const metadata = {
  title: "My Data Analyst Portfolio",
  description: "Personal portfolio website of a Data Analyst",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
