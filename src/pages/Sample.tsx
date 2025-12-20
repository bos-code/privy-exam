import React from "react";

export default function Sample(): JSX.Element {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100">
      <h1 className="text-2xl font-medium">Sample Page</h1>
      <p className="text-slate-600 dark:text-slate-300">
        This is a dummy route used to test React Router.
      </p>
    </div>
  );
}
