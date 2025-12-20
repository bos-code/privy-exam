import React from "react";

export default function Home(): JSX.Element {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <h1 className="text-3xl font-semibold">Home — Tailwind + Router</h1>
      <p className="text-slate-600 dark:text-slate-300">
        If you see this, Tailwind is working and routing is enabled.
      </p>
    </div>
  );
}
