import { ThemeToggle } from "../ButtonTheme/page";
import TerminalIcon from "@mui/icons-material/Terminal";
import SettingsIcon from "@mui/icons-material/Settings";
export default function Header() {
  return (
    <header className="border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-background-dark/50 backdrop-blur-md sticky top-0 z-50">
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
          <div className="flex items-center gap-3 pl-2">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold leading-none">
                Alex Developer
              </p>
              <p className="text-xs text-primary font-medium mt-1">Pro Plan</p>
            </div>
            <div className="size-10 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-primary/20 overflow-hidden">
              <img
                className="w-full h-full object-cover"
                data-alt="User profile avatar of Alex Developer"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBF_iZ1GxZ3v2TXCgwS7L8Hl7XhL-jbchapjBkgDknTgZOsTxn0qPk69yZKV94hkTwhlKO8GCRzYJp4jQ0DanTtmjslsv2I4vGIiiDciCSu-BClOCUUmUm4zLROfl5TWh4qeyIUjk52JioZ29K9Tj9bUJ4ucbxG3oho8-Ysdpp0l-RpMiTSr5KnN9m96u-w6OuosFyzsWvAQezsCqT4Tf_gsL8IFi73-cuM6oea-hhSeJByqOkCTeQM5MpzslEHsXdNm6r2tP7-vEk"
              />
            </div>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
