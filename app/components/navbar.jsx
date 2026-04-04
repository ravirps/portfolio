"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

function Navbar() {
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);

  return (
    <nav className="bg-transparent">
      <div className="flex items-center justify-between py-5">
        <div className="flex flex-shrink-0 items-center">
          <Link
            href="/"
            className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#16f2b3] shadow-lg">
              <Image
                src="/image/biodata/boat-photo.jpg"
                alt="Ravi Pratap Singh"
                width={40}
                height={40}
                className="object-cover"
                priority
              />
            </div>
            <span className="text-[#16f2b3] text-xl font-bold">RAVI PRATAP SINGH</span>
          </Link>
        </div>

        <ul className="mt-4 flex h-screen max-h-0 w-full flex-col items-start text-sm opacity-0 md:mt-0 md:h-auto md:max-h-screen md:w-auto md:flex-row md:space-x-1 md:border-0 md:opacity-100" id="navbar-default">
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#about">
              <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">ABOUT</div>
            </Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#experience"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">EXPERIENCE</div></Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#skills"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">SKILLS</div></Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#education"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">EDUCATION</div></Link>
          </li>
          <li 
            className="relative group"
            onMouseEnter={() => setIsProjectsOpen(true)}
            onMouseLeave={() => setIsProjectsOpen(false)}
          >
            <Link 
              href="/#projects" 
              className="block px-4 py-2 no-underline outline-none hover:no-underline"
            >
              <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">
                PROJECTS ▾
              </div>
            </Link>
            {isProjectsOpen && (
              <div className="absolute top-full left-0 mt-0 bg-[#0d1224] border border-[#353951] rounded-md shadow-lg min-w-[240px] z-50">
                <div className="px-4 py-2 text-xs text-gray-400 border-b border-[#353951]">Live Apps</div>
                <Link 
                  href="/gmail-organizer" 
                  className="block px-4 py-3 text-sm text-white hover:bg-[#1a1f35] hover:text-[#16f2b3] transition-colors duration-300 no-underline"
                  onClick={() => setIsProjectsOpen(false)}
                >
                  <div className="font-medium">AI Powered Gmail Organiser</div>
                  <div className="text-xs text-gray-400 mt-1">Organize emails with AI</div>
                </Link>
                <Link 
                  href="/kanban" 
                  className="block px-4 py-3 text-sm text-white hover:bg-[#1a1f35] hover:text-[#16f2b3] transition-colors duration-300 no-underline border-t border-[#353951]"
                  onClick={() => setIsProjectsOpen(false)}
                >
                  <div className="font-medium">Kanban Board</div>
                  <div className="text-xs text-gray-400 mt-1">Task management system</div>
                </Link>
              </div>
            )}
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/resume"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">RESUME</div></Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;