import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/contexts/AuthContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Presidency Senior Secondary School, Silchar",
    template: "%s | Presidency Senior Secondary School"
  },
  description: "Excellence in education from Class 1 to 12. Presidency Senior Secondary School, Silchar offers quality education with modern facilities, experienced faculty, and holistic development approach.",
  keywords: ["school", "education", "Silchar", "Assam", "SEBA", "secondary school", "admission", "presidency"],
  authors: [{ name: "Presidency Senior Secondary School" }],
  creator: "Presidency Senior Secondary School",
  publisher: "Presidency Senior Secondary School",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://presidencyschool.edu.in'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://presidencyschool.edu.in',
    title: 'Presidency Senior Secondary School, Silchar',
    description: 'Excellence in education from Class 1 to 12. Quality education with modern facilities and experienced faculty.',
    siteName: 'Presidency Senior Secondary School',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Presidency Senior Secondary School, Silchar',
    description: 'Excellence in education from Class 1 to 12. Quality education with modern facilities and experienced faculty.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <AuthProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
