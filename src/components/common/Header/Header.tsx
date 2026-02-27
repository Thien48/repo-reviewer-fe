"use client";
import Image from "next/image";
import SettingsIcon from "@mui/icons-material/Settings";
import TerminalIcon from "@mui/icons-material/Terminal";
import { User } from "@/types/User";
import ThemeToggle from "../ButtonTheme/ButtonTheme";
export default function Header({ user }: { user: User | null }) {
  return (
    <header className="border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-background/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center">
            <TerminalIcon />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            AI Repo Reviewer
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors">
            <SettingsIcon className="size-5" />
          </button>
          <div className="h-6 w-px bg-slate-200 dark:border-slate-800"></div>
          {user ? (
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold leading-none">
                  {user.name}
                </p>
                <p className="text-xs text-primary font-medium mt-1">
                  {user.plan}
                </p>
              </div>
              <div className="size-10 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-primary/20 overflow-hidden">
                {user.avatar && (
                  <Image
                    src={user.avatar}
                    alt="User profile avatar"
                    width={100}
                    height={100}
                  />
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3 pl-2">
              <a
                href="/login"
                className="text-sm font-medium text-slate-900 dark:text-slate-100 hover:text-primary dark:hover:text-primary transition-colors"
              >
                Sign in
              </a>

              <a
                href="/register"
                className="px-4 py-2 text-sm font-semibold bg-primary text-slate-900 dark:text-slate-100 rounded-lg hover:opacity-90 transition"
              >
                Sign up
              </a>
            </div>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
