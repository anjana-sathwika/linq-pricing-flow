import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "LinQ - GoTogetherRides",
  description: "Share rides, share costs, go together.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <main className="container">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
