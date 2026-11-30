// The frame every page sits inside: page title, language, and the stylesheet.
// You rarely need to touch this file.

import "./globals.css";

export const metadata = {
  title: "Doll's Year",
  description: "Doll's Year — @dollsyear",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
