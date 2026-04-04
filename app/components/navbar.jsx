"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import ThemeToggle from "./theme-toggle";

function Navbar() {
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);

  return (
    <nav className="bg-transparent">
      <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="flex min-w-0 flex-shrink-0 items-center">
          <Link href="/" className="flex items-center gap-2 sm:gap-3">
            <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-primary shadow-lg shadow-primary/20">
              <Image
                src="/image/biodata/boat-photo.jpg"
                alt="Ravi Pratap Singh"
                width={40}
                height={40}
                className="object-cover"
                priority
              />
            </div>
            <span className="truncate text-lg font-bold text-primary sm:text-xl">
              RAVI PRATAP SINGH
            </span>
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end md:gap-1">
          <ul
            className="flex flex-row flex-wrap items-center gap-x-0 gap-y-1 text-xs sm:text-sm"
            id="navbar-default"
          >
            <li>
              <Link
                className="block px-2 py-2 no-underline outline-none hover:no-underline sm:px-4"
                href="/#about"
              >
                <div className="text-foreground transition-colors duration-300 hover:text-primary">
                  ABOUT
                </div>
              </Link>
            </li>
            <li>
              <Link
                className="block px-2 py-2 no-underline outline-none hover:no-underline sm:px-4"
                href="/#education"
              >
                <div className="text-foreground transition-colors duration-300 hover:text-primary">
                  EDUCATION
                </div>
              </Link>
            </li>
            <li>
              <Link
                className="block px-2 py-2 no-underline outline-none hover:no-underline sm:px-4"
                href="/#experience"
              >
                <div className="text-foreground transition-colors duration-300 hover:text-primary">
                  EXPERIENCE
                </div>
              </Link>
            </li>
            <li>
              <Link
                className="block px-2 py-2 no-underline outline-none hover:no-underline sm:px-4"
                href="/#skills"
              >
                <div className="text-foreground transition-colors duration-300 hover:text-primary">
                  SKILLS
                </div>
              </Link>
            </li>
            <li
              className="group relative"
              onMouseEnter={() => setIsProjectsOpen(true)}
              onMouseLeave={() => setIsProjectsOpen(false)}
            >
              <Link
                href="/#projects"
                className="block px-2 py-2 no-underline outline-none hover:no-underline sm:px-4"
              >
                <div className="text-foreground transition-colors duration-300 hover:text-primary">
                  PROJECTS ▾
                </div>
              </Link>
              {isProjectsOpen && (
                <div className="absolute left-0 top-full z-50 mt-0 min-w-[240px] rounded-md border border-border bg-popover shadow-lg">
                  <div className="border-b border-border px-4 py-2 text-xs text-muted-foreground">
                    Live Apps
                  </div>
                  <Link
                    href="/gmail-organizer"
                    className="block px-4 py-3 text-sm text-popover-foreground no-underline transition-colors duration-300 hover:bg-accent hover:text-accent-foreground"
                    onClick={() => setIsProjectsOpen(false)}
                  >
                    <div className="font-medium">AI Powered Gmail Organiser</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Organize emails with AI
                    </div>
                  </Link>
                  <Link
                    href="/kanban"
                    className="block border-t border-border px-4 py-3 text-sm text-popover-foreground no-underline transition-colors duration-300 hover:bg-accent hover:text-accent-foreground"
                    onClick={() => setIsProjectsOpen(false)}
                  >
                    <div className="font-medium">Kanban Board</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Task management system
                    </div>
                  </Link>
                </div>
              )}
            </li>
            <li>
              <Link
                className="block px-2 py-2 no-underline outline-none hover:no-underline sm:px-4"
                href="/resume"
              >
                <div className="text-foreground transition-colors duration-300 hover:text-primary">
                  RESUME
                </div>
              </Link>
            </li>
          </ul>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
