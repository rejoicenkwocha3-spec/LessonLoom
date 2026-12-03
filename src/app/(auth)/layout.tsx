import { Logo, Sparkle, Burst } from "@/components/ui";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-b from-[#FFA94D] via-[#C7708F] to-[#7B2FF7]">
      <Burst className="absolute -left-20 bottom-10 opacity-80" size={320} />
      <Sparkle className="absolute right-[10%] top-[12%] animate-twinkle text-white" size={40} />
      <div className="container-x relative z-10 py-6"><div className="inline-block rounded-2xl bg-cream px-4 py-1"><Logo /></div></div>
      <div className="relative z-10 flex flex-1 items-center justify-center px-5 pb-16">{children}</div>
    </div>
  );
}
