import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "LessonLoom: AI platform for teachers and schools", template: "%s | LessonLoom" },
  description: "LessonLoom gives teachers, students and schools safe, practical AI tools for planning, feedback, assessment and learning.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#6D28F0" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
