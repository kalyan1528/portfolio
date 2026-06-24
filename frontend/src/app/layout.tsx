import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jadpoad Kalyan | AI & ML Portfolio",
  description:
    "Portfolio of Jadpoad Kalyan, B.Tech CSE (AI & ML) student focused on software development, machine learning, NLP systems, and LLM applications.",
  keywords: ["Jadpoad Kalyan", "AI ML", "Software Development", "Machine Learning", "NLP", "LLM"],
  openGraph: {
    title: "Jadpoad Kalyan | AI & ML Portfolio",
    description:
      "Premium portfolio showcasing resume-verified education, internships, skills, certifications, and AI/ML projects.",
    type: "website",
    locale: "en_IN"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jadpoad Kalyan",
    address: "Hyderabad, India",
    email: "kalyanjadpoad@gmail.com",
    telephone: "+91 7981636752",
    sameAs: ["https://linkedin.com/in/kalyan-jadpoad", "https://github.com/kalyan1528"],
    alumniOf: "Malla Reddy Engineering College, Hyderabad"
  };

  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
