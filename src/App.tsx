import React from "react";
import "./App.css";
import { Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Sample from "./pages/Sample";

export default function App(): JSX.Element {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <nav className="p-4 border-b bg-slate-50 dark:bg-slate-800">
        <div className="container mx-auto flex gap-4">
          <Link to="/" className="font-medium hover:underline">
            Home
          </Link>
          <Link to="/sample" className="font-medium hover:underline">
            Sample
          </Link>
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/sample" element={<Sample />} />
        </Routes>
      </main>
    </div>
  );
}
