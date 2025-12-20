import React from "react";

function IconEmail() {
  return (
    <svg
      className="w-5 h-5 text-slate-400"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M16 12v.01M12 12v.01M8 12v.01M21 12c0 4.418-4.03 8-9 8s-9-3.582-9-8 4.03-8 9-8 9 3.582 9 8z"
      />
    </svg>
  );
}

function IconLock() {
  return (
    <svg
      className="w-5 h-5 text-slate-400"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 11c1.657 0 3 1.343 3 3v2H9v-2c0-1.657 1.343-3 3-3z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M7 11V9a5 5 0 0110 0v2"
      />
    </svg>
  );
}

export default function Login(): JSX.Element {
  return (
    <div className="min-h-screen flex items-center justify-center bg-teal-50 dark:bg-slate-900">
      <div className="relative w-[880px] max-w-full mx-4 rounded-lg shadow-2xl overflow-hidden">
        {/* Left image panel */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-1/2">
          <div className="h-full w-full bg-[url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=60')] bg-cover bg-center filter saturate-75 mix-blend-overlay opacity-90"></div>
          <div className="absolute inset-0 bg-teal-600/80" />
          <svg
            className="absolute right-0 top-0 h-full w-24 text-white"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden>
            <path
              d="M0,0 C50,100 50,0 100,100 L100,0 Z"
              fill="white"
              opacity="1"
            />
          </svg>
        </div>

        {/* Right form panel */}
        <div className="relative bg-white dark:bg-slate-800 w-full md:ml-auto md:w-1/2 p-10 md:pl-20">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Welcome
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
            Log in to your account to continue
          </p>

          <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <label className="block">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <IconEmail />
                </div>
                <input
                  type="email"
                  placeholder="awesome@user.com"
                  className="w-full pl-10 pr-3 py-3 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-400"
                  required
                />
              </div>
            </label>

            <label className="block">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <IconLock />
                </div>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3 py-3 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-400"
                  required
                />
              </div>
            </label>

            <div className="flex items-center justify-between">
              <a href="#" className="text-sm text-slate-500 hover:underline">
                Forgot your password?
              </a>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-emerald-400 hover:bg-emerald-450 text-white font-semibold shadow">
                Log In
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-300">
            Don't have an account?{" "}
            <a className="text-teal-600 hover:underline" href="#">
              Sign up
            </a>
          </p>

          <div className="mt-6 flex justify-center gap-4 text-slate-400">
            <button
              aria-label="facebook"
              className="p-2 rounded bg-slate-100 dark:bg-slate-700 hover:opacity-90">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden>
                <path d="M22 12a10 10 0 10-11.5 9.93v-7.03H8.9v-2.9h1.6V9.6c0-1.58.94-2.45 2.38-2.45.69 0 1.41.12 1.41.12v1.55h-.8c-.79 0-1.03.49-1.03.99v1.2h1.75l-.28 2.9h-1.47V21.9A10 10 0 0022 12z" />
              </svg>
            </button>
            <button
              aria-label="twitter"
              className="p-2 rounded bg-slate-100 dark:bg-slate-700 hover:opacity-90">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden>
                <path d="M22 5.92c-.66.3-1.37.5-2.12.6.76-.46 1.34-1.18 1.61-2.04-.72.42-1.52.72-2.37.88A4.06 4.06 0 0015.5 4c-2.26 0-4.1 1.84-4.1 4.12 0 .32.04.63.1.93-3.4-.17-6.4-1.83-8.42-4.34-.35.6-.55 1.3-.55 2.05 0 1.42.73 2.68 1.84 3.41-.67-.02-1.3-.2-1.86-.5v.05c0 1.98 1.38 3.62 3.2 4-.33.09-.68.14-1.04.14-.25 0-.5-.03-.74-.07.5 1.55 1.95 2.68 3.67 2.71A8.16 8.16 0 012 19.54a11.5 11.5 0 006.29 1.84c7.55 0 11.68-6.27 11.68-11.71 0-.18-.01-.35-.02-.53.8-.56 1.5-1.27 2.05-2.07-.73.33-1.51.54-2.33.64z" />
              </svg>
            </button>
            <button
              aria-label="linkedin"
              className="p-2 rounded bg-slate-100 dark:bg-slate-700 hover:opacity-90">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden>
                <path d="M19 3A2 2 0 0121 5v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14zm-9 7H7v7h3v-7zm-1.5-3a1.75 1.75 0 100 3.5 1.75 1.75 0 000-3.5zM17 10h-2.5v1.02c-.34-.62-1.1-1.02-1.8-1.02-1.64 0-3 1.4-3 3.12V17h3v-3.38c0-.82.68-1.5 1.5-1.5s1.5.68 1.5 1.5V17H17v-7z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
