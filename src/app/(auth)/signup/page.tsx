import type { Metadata } from "next";
import { SignupForm } from "@/components/AuthForm";
export const metadata: Metadata = { title: "Get started" };
export default function Page() { return <SignupForm />; }
