import { Scroll } from "lucide-react";

export default function SecessaoTitle() {
  return (
    <h1 className="flex items-center justify-center gap-3 text-4xl sm:text-5xl font-black tracking-tight text-slate-950 select-none my-1" style={{ fontFamily: "var(--font-title)" }}>
      <span className="inline-flex items-center justify-center p-2 bg-red-400 rounded-xl border-3 border-slate-950 shadow-[2.5px_2.5px_0px_0px_#000]">
        <Scroll className="w-7 h-7 sm:w-9 sm:h-9" strokeWidth={2.8} />
      </span>
      <span>SECESSÃO</span>
    </h1>
  );
}