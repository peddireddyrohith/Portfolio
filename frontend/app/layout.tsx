import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rohith Peddireddy — Software Engineer",
  description:
    "Portfolio of Rohith Peddireddy — a B.Tech CSE student specializing in Full Stack Development and Artificial Intelligence.",
  keywords: ["Software Engineer", "AI", "Machine Learning", "Developer", "Portfolio", "React", "Next.js"],
  authors: [{ name: "Rohith Peddireddy" }],
  openGraph: {
    title: "Rohith Peddireddy — Software Engineer",
    description: "Portfolio of Rohith Peddireddy — a B.Tech CSE student specializing in Full Stack Development and Artificial Intelligence.",
    type: "website",
    url: "https://deekshith.co.in",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&family=JetBrains+Mono:wght@100;200;300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#07040f] text-white antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
