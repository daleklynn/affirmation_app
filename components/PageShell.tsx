import React from "react";

interface PageShellProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export default function PageShell({ title, subtitle, children }: PageShellProps) {
  return (
    <div
      className="min-h-dvh w-full pb-40 pt-24 px-5"
      style={{
        background:
          "radial-gradient(at 20% 0%, rgba(247,178,108,0.18) 0%, transparent 55%), radial-gradient(at 80% 100%, rgba(139,92,246,0.2) 0%, transparent 55%), linear-gradient(180deg, #0a0514 0%, #120a26 50%, #0a0514 100%)",
      }}
    >
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 fade-in-up">
          <h1 className="serif text-4xl sm:text-5xl text-white tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 text-sm text-white/60 max-w-lg leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </div>
    </div>
  );
}
