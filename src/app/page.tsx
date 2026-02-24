import Header from "@/components/common/Header/page";
import { Checkbox } from "@/components/ui/checkbox";
import HistoryIcon from "@mui/icons-material/History";
import WebhookIcon from "@mui/icons-material/Webhook";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ScheduleIcon from "@mui/icons-material/Schedule";
import LinkIcon from "@mui/icons-material/Link";
import BoltIcon from "@mui/icons-material/Bolt";
import TuneIcon from "@mui/icons-material/Tune";
import FolderOpenIcon from "@mui/icons-material/FolderOpen";
import LabelImportantIcon from "@mui/icons-material/LabelImportant";
import VerifiedIcon from "@mui/icons-material/Verified";
import DescriptionIcon from "@mui/icons-material/Description";
import SecurityIcon from "@mui/icons-material/Security";
import ArchiveIcon from "@mui/icons-material/Archive";
import CheckIcon from "@mui/icons-material/Check";
import { Link } from "lucide-react";
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Main Controls */}
        <div className="lg:col-span-8 space-y-8">
          {/* Hero Section & Input */}
          <section className="bg-white dark:bg-slate-900/40 p-8 rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                Analyze Your Codebase
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mb-8">
                Enter a public or private GitHub URL to receive an AI-powered
                architectural and security review.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1 group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <LinkIcon className="text-slate-400 group-focus-within:text-primary transition-colors" />
                  </div>
                  <input
                    className="w-full pl-11 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-900 dark:text-slate-100 transition-all"
                    placeholder="https://github.com/username/repository"
                    type="text"
                  />
                </div>
                <button className="bg-primary hover:bg-primary/90 text-background-dark font-bold px-8 py-4 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/10">
                  <span>Start Review</span>
                  <BoltIcon />
                </button>
              </div>
            </div>
          </section>
          {/* Configuration Options */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <TuneIcon className="text-primary" />
                {/* Review Parameters */}
              </h3>
              <button className="text-xs font-semibold text-primary uppercase tracking-wider hover:underline">
                Select All
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Option 1 */}
              <label className="relative cursor-pointer group">
                <Checkbox className="peer sr-only" checked={true} />
                <div className="p-5 rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/20 group-hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 peer-checked:text-primary">
                      <FolderOpenIcon />
                    </div>
                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-700 peer-checked:bg-primary peer-checked:border-primary flex items-center justify-center">
                      <CheckIcon className="text-background-dark text-[14px] font-bold" />
                    </div>
                  </div>
                  <h4 className="font-bold mb-1">Folder Structure</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Analysis of directory hierarchy and modularity.
                  </p>
                </div>
              </label>
              {/* Option 2 */}
              <label className="relative cursor-pointer group">
                <Checkbox className="peer sr-only" checked={true} />
                <div className="p-5 rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/20 group-hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 peer-checked:text-primary">
                      <LabelImportantIcon />
                    </div>
                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-700 peer-checked:bg-primary peer-checked:border-primary flex items-center justify-center">
                      <CheckIcon className="text-background-dark text-[14px] font-bold" />
                    </div>
                  </div>
                  <h4 className="font-bold mb-1">File Naming</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Consistency with CamelCase, kebab-case, or snake_case.
                  </p>
                </div>
              </label>
              {/* Option 3 */}
              <label className="relative cursor-pointer group">
                <Checkbox className="peer sr-only" checked={true} />
                <div className="p-5 rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/20 group-hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 peer-checked:text-primary">
                      <VerifiedIcon />
                    </div>
                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-700 peer-checked:bg-primary peer-checked:border-primary flex items-center justify-center">
                      <CheckIcon className="text-background-dark text-[14px] font-bold" />
                    </div>
                  </div>
                  <h4 className="font-bold mb-1">Code Quality</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Linting, DRY principles, and cognitive complexity.
                  </p>
                </div>
              </label>
              {/* Option 4   */}
              <label className="relative cursor-pointer group">
                <input className="peer sr-only" type="checkbox" />
                <div className="p-5 rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/20 group-hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 peer-checked:text-primary">
                      <DescriptionIcon />
                    </div>
                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-700 peer-checked:bg-primary peer-checked:border-primary flex items-center justify-center">
                      <CheckIcon className="text-background-dark text-[14px] font-bold" />
                    </div>
                  </div>
                  <h4 className="font-bold mb-1">Documentation</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    README coverage, JSDoc, and inline commenting.
                  </p>
                </div>
              </label>
              {/* Option 5 */}
              <label className="relative cursor-pointer group">
                <Checkbox className="peer sr-only" checked={true} />
                <div className="p-5 rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/20 group-hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 peer-checked:text-primary">
                      <SecurityIcon />
                    </div>
                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-700 peer-checked:bg-primary peer-checked:border-primary flex items-center justify-center">
                      <CheckIcon className="text-background-dark text-[14px] font-bold" />
                    </div>
                  </div>
                  <h4 className="font-bold mb-1">Security</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Vulnerability scans and dependency audits.
                  </p>
                </div>
              </label>
            </div>
          </section>
        </div>
        {/* Right Column: Sidebar / History   */}
        <aside className="lg:col-span-4 flex flex-col h-full">
          <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl flex-1 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <HistoryIcon className="text-primary" />
                Recent History
              </h3>
              <span className="text-xs font-semibold px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                12 Total
              </span>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3">
              History Item 1
              <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/50 hover:border-primary/40 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <ArchiveIcon className="text-[18px] text-slate-400" />
                    <p className="text-sm font-semibold truncate max-w-[140px]">
                      facebook/react
                    </p>
                  </div>
                  <span className="text-[10px] font-bold bg-green-500/20 text-green-500 px-1.5 py-0.5 rounded">
                    98%
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1">
                    <ScheduleIcon className="text-[12px] text-slate-400" />
                    <span>2 hours ago</span>
                  </div>
                  <span className="group-hover:text-primary transition-colors">
                    View Report →
                  </span>
                </div>
              </div>
              {/* History Item 2 */}
              <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/50 hover:border-primary/40 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <ArchiveIcon className="text-[18px] text-slate-400" />
                    <p className="text-sm font-semibold truncate max-w-[140px]">
                      vercel/next.js
                    </p>
                  </div>
                  <span className="text-[10px] font-bold bg-yellow-500/20 text-yellow-500 px-1.5 py-0.5 rounded">
                    84%
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1">
                    <ScheduleIcon className="text-[12px] text-slate-400" />
                    <span>Yesterday</span>
                  </div>
                  <span className="group-hover:text-primary transition-colors">
                    View Report →
                  </span>
                </div>
              </div>
              {/* History Item 3 */}
              <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/50 hover:border-primary/40 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <ArchiveIcon className="text-[18px] text-slate-400" />
                    <p className="text-sm font-semibold truncate max-w-[140px]">
                      tailwind/ui
                    </p>
                  </div>
                  <span className="text-[10px] font-bold bg-green-500/20 text-green-500 px-1.5 py-0.5 rounded">
                    92%
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1">
                    <ScheduleIcon className="text-[12px] text-slate-400" />
                    <span>Oct 22, 2023</span>
                  </div>
                  <span className="group-hover:text-primary transition-colors">
                    View Report →
                  </span>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/50 hover:border-primary/40 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <ArchiveIcon className="text-[18px] text-slate-400" />
                    <p className="text-sm font-semibold truncate max-w-[140px]">
                      openai/sdk
                    </p>
                  </div>
                  <span className="text-[10px] font-bold bg-red-500/20 text-red-500 px-1.5 py-0.5 rounded">
                    67%
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1">
                    <ScheduleIcon className="text-[12px] text-slate-400" />
                    <span>Oct 20, 2023</span>
                  </div>
                  <span className="group-hover:text-primary transition-colors">
                    View Report →
                  </span>
                </div>
              </div>
            </div>
            <div className="p-4 bg-slate-100/50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800">
              <button className="w-full text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-primary flex items-center justify-center gap-2 transition-colors">
                View All History
                <ExpandMoreIcon className="text-[14px]" />
              </button>
            </div>
          </div>
          <div className="mt-6 p-6 rounded-xl bg-linear-to-br from-primary/20 to-transparent border border-primary/30 relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="font-bold text-slate-100 mb-1">API Integration</h4>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                Connect your GitHub Org for automatic CI/CD reviews on every
                Pull Request.
              </p>
              <button className="bg-primary/10 hover:bg-primary/20 border border-primary/40 text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-2 rounded transition-all">
                Configure Webhooks
              </button>
            </div>
            <WebhookIcon className="absolute -right-2 -bottom-2 text-6xl text-primary/10 group-hover:scale-110 transition-transform duration-500 pointer-events-none" />
          </div>
        </aside>
      </main>
    </div>
  );
}
