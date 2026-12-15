"use client";
import { useEffect, useState } from "react";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);
  return (
    <footer className="border-t border-white/10 bg-[#0d1424] py-7">
      <div className="container-custom flex flex-col items-center justify-between gap-4 text-sm text-gray-500 sm:flex-row">
        <p>© {currentYear} Balakrishnan. All rights reserved.</p>

        {/* <a href="#home" className="transition hover:text-indigo-400">
          Back to top ↑
        </a> */}
      </div>
    </footer>
  );
}
