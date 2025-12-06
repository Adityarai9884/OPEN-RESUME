import "globals.css";
import { TopNavBar } from "components/TopNavBar";
import { Analytics } from "@vercel/analytics/react";

export const metadata = {
  title: "Resume Builder - Free Resume Builder for India",
  description:
    "Resume Builder is a free, open-source, and powerful resume builder designed for Indian job seekers. Create a modern professional resume in 3 simple steps that works well with Indian companies and ATS systems.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <TopNavBar />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
