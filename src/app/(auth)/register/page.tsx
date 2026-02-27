import "./register.css";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
export default function RegisterPage() {
  return (
    <div className="flex min-h-screen w-full flex-col lg:flex-row">
      <div className="relative hidden lg:flex lg:w-1/2 flex-col justify-center px-12 xl:px-24 bg-background-dark overflow-hidden border-r border-slate-800">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-primary/5 rounded-full blur-[100px]"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="text-primary">
              <svg
                className="size-10"
                fill="none"
                viewBox="0 0 48 48"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13.8261 30.5736C16.7203 29.8826 20.2244 29.4783 24 29.4783C27.7756 29.4783 31.2797 29.8826 34.1739 30.5736C36.9144 31.2278 39.9967 32.7669 41.3563 33.8352L24.8486 7.36089C24.4571 6.73303 23.5429 6.73303 23.1514 7.36089L6.64374 33.8352C8.00331 32.7669 11.0856 31.2278 13.8261 30.5736Z"
                  fill="currentColor"
                ></path>
                <path
                  clipRule="evenodd"
                  d="M39.998 35.764C39.9944 35.7463 39.9875 35.7155 39.9748 35.6706C39.9436 35.5601 39.8949 35.4259 39.8346 35.2825C39.8168 35.2403 39.7989 35.1993 39.7813 35.1602C38.5103 34.2887 35.9788 33.0607 33.7095 32.5189C30.9875 31.8691 27.6413 31.4783 24 31.4783C20.3587 31.4783 17.0125 31.8691 14.2905 32.5189C12.0012 33.0654 9.44505 34.3104 8.18538 35.1832C8.17384 35.2075 8.16216 35.233 8.15052 35.2592C8.09919 35.3751 8.05721 35.4886 8.02977 35.589C8.00356 35.6848 8.00039 35.7333 8.00004 35.7388C8.00004 35.739 8 35.7393 8.00004 35.7388C8.00004 35.7641 8.0104 36.0767 8.68485 36.6314C9.34546 37.1746 10.4222 37.7531 11.9291 38.2772C14.9242 39.319 19.1919 40 24 40C28.8081 40 33.0758 39.319 36.0709 38.2772C37.5778 37.7531 38.6545 37.1746 39.3151 36.6314C39.9006 36.1499 39.9857 35.8511 39.998 35.764ZM4.95178 32.7688L21.4543 6.30267C22.6288 4.4191 25.3712 4.41909 26.5457 6.30267L43.0534 32.777C43.0709 32.8052 43.0878 32.8338 43.104 32.8629L41.3563 33.8352C43.104 32.8629 43.1038 32.8626 43.104 32.8629L43.1051 32.865L43.1065 32.8675L43.1101 32.8739L43.1199 32.8918C43.1276 32.906 43.1377 32.9246 43.1497 32.9473C43.1738 32.9925 43.2062 33.0545 43.244 33.1299C43.319 33.2792 43.4196 33.489 43.5217 33.7317C43.6901 34.1321 44 34.9311 44 35.7391C44 37.4427 43.003 38.7775 41.8558 39.7209C40.6947 40.6757 39.1354 41.4464 37.385 42.0552C33.8654 43.2794 29.133 44 24 44C18.867 44 14.1346 43.2794 10.615 42.0552C8.86463 41.4464 7.30529 40.6757 6.14419 39.7209C4.99695 38.7775 3.99999 37.4427 3.99999 35.7391C3.99999 34.8725 4.29264 34.0922 4.49321 33.6393C4.60375 33.3898 4.71348 33.1804 4.79687 33.0311C4.83898 32.9556 4.87547 32.8935 4.9035 32.8471C4.91754 32.8238 4.92954 32.8043 4.93916 32.7889L4.94662 32.777L4.95178 32.7688ZM35.9868 29.004L24 9.77997L12.0131 29.004C12.4661 28.8609 12.9179 28.7342 13.3617 28.6282C16.4281 27.8961 20.0901 27.4783 24 27.4783C27.9099 27.4783 31.5719 27.8961 34.6383 28.6282C35.082 28.7342 35.5339 28.8609 35.9868 29.004Z"
                  fill="currentColor"
                  fillRule="evenodd"
                ></path>
              </svg>
            </div>
            <span className="text-2xl font-black tracking-tight">
              AI Repo Reviewer
            </span>
          </div>
          <h1 className="text-5xl xl:text-6xl font-black leading-tight mb-6 text-white tracking-tight">
            Join the future of{" "}
            <span className="text-primary">code reviews</span>
          </h1>
          <p className="text-lg xl:text-xl text-slate-400 mb-12 max-w-lg leading-relaxed">
            Elevate your pull requests with instant AI feedback. Get automated
            reviews that help you ship cleaner code faster.
          </p>
          <div className="backdrop-blur-sm border border-[rgba(255, 255, 255, 0.1)] rounded-xl p-6 shadow-2xl relative">
            <div className="flex items-center gap-2 mb-4 border-b border-slate-700/50 pb-3">
              <div className="flex gap-1.5">
                <div className="size-3 rounded-full bg-red-500/50"></div>
                <div className="size-3 rounded-full bg-yellow-500/50"></div>
                <div className="size-3 rounded-full bg-green-500/50"></div>
              </div>
              <span className="text-xs text-slate-500 font-mono ml-2">
                auth_service.py — 74% efficiency
              </span>
            </div>
            <div className="space-y-3 font-mono text-sm">
              <div className="flex gap-4">
                <span className="text-slate-600">42</span>
                <span className="text-slate-300">
                  def validate_user(token):
                </span>
              </div>
              <div className="flex gap-4 bg-primary/10 -mx-6 px-6 border-y border-primary/20 relative">
                <span className="text-slate-600">43</span>
                <span className="text-slate-300">
                  {" "}
                  if not token or len(token) &lt; 32:
                </span>
                <div className="absolute right-4 top-5 glass-panel bg-primary/20 border-primary/40 rounded-lg p-3 shadow-xl max-w-[200px]">
                  <div className="flex items-center gap-2 mb-1">
                    <AutoAwesomeIcon className=" text-primary text-sm" />
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
                      AI Insight
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-200 leading-snug">
                    Consider checking token format against known JWT patterns.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600">44</span>
                <span className="text-slate-300"> return False</span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600">45</span>
                <span className="text-slate-300"> return True</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-24 xl:px-32 bg-background-light dark:bg-background-dark">
        <div className="mx-auto w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div className="text-primary">
              <svg
                className="size-8"
                fill="none"
                viewBox="0 0 48 48"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13.8261 30.5736C16.7203 29.8826 20.2244 29.4783 24 29.4783C27.7756 29.4783 31.2797 29.8826 34.1739 30.5736C36.9144 31.2278 39.9967 32.7669 41.3563 33.8352L24.8486 7.36089C24.4571 6.73303 23.5429 6.73303 23.1514 7.36089L6.64374 33.8352C8.00331 32.7669 11.0856 31.2278 13.8261 30.5736Z"
                  fill="currentColor"
                ></path>
                <path
                  clipRule="evenodd"
                  d="M39.998 35.764C39.9944 35.7463 39.9875 35.7155 39.9748 35.6706C39.9436 35.5601 39.8949 35.4259 39.8346 35.2825C39.8168 35.2403 39.7989 35.1993 39.7813 35.1602C38.5103 34.2887 35.9788 33.0607 33.7095 32.5189C30.9875 31.8691 27.6413 31.4783 24 31.4783C20.3587 31.4783 17.0125 31.8691 14.2905 32.5189C12.0012 33.0654 9.44505 34.3104 8.18538 35.1832C8.17384 35.2075 8.16216 35.233 8.15052 35.2592C8.09919 35.3751 8.05721 35.4886 8.02977 35.589C8.00356 35.6848 8.00039 35.7333 8.00004 35.7388C8.00004 35.739 8 35.7393 8.00004 35.7388C8.00004 35.7641 8.0104 36.0767 8.68485 36.6314C9.34546 37.1746 10.4222 37.7531 11.9291 38.2772C14.9242 39.319 19.1919 40 24 40C28.8081 40 33.0758 39.319 36.0709 38.2772C37.5778 37.7531 38.6545 37.1746 39.3151 36.6314C39.9006 36.1499 39.9857 35.8511 39.998 35.764ZM4.95178 32.7688L21.4543 6.30267C22.6288 4.4191 25.3712 4.41909 26.5457 6.30267L43.0534 32.777C43.0709 32.8052 43.0878 32.8338 43.104 32.8629L41.3563 33.8352C43.104 32.8629 43.1038 32.8626 43.104 32.8629L43.1051 32.865L43.1065 32.8675L43.1101 32.8739L43.1199 32.8918C43.1276 32.906 43.1377 32.9246 43.1497 32.9473C43.1738 32.9925 43.2062 33.0545 43.244 33.1299C43.319 33.2792 43.4196 33.489 43.5217 33.7317C43.6901 34.1321 44 34.9311 44 35.7391C44 37.4427 43.003 38.7775 41.8558 39.7209C40.6947 40.6757 39.1354 41.4464 37.385 42.0552C33.8654 43.2794 29.133 44 24 44C18.867 44 14.1346 43.2794 10.615 42.0552C8.86463 41.4464 7.30529 40.6757 6.14419 39.7209C4.99695 38.7775 3.99999 37.4427 3.99999 35.7391C3.99999 34.8725 4.29264 34.0922 4.49321 33.6393C4.60375 33.3898 4.71348 33.1804 4.79687 33.0311C4.83898 32.9556 4.87547 32.8935 4.9035 32.8471C4.91754 32.8238 4.92954 32.8043 4.93916 32.7889L4.94662 32.777L4.95178 32.7688ZM35.9868 29.004L24 9.77997L12.0131 29.004C12.4661 28.8609 12.9179 28.7342 13.3617 28.6282C16.4281 27.8961 20.0901 27.4783 24 27.4783C27.9099 27.4783 31.5719 27.8961 34.6383 28.6282C35.082 28.7342 35.5339 28.8609 35.9868 29.004Z"
                  fill="currentColor"
                  fillRule="evenodd"
                ></path>
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight">
              AI Repo Reviewer
            </span>
          </div>
          <div className="mb-10 text-left">
            <h2 className="text-3xl font-bold text-white mb-2">
              Create an account
            </h2>
            <p className="text-slate-400">Start shipping better code today.</p>
          </div>
          <button className="flex w-full items-center justify-center gap-3 rounded-lg bg-primary px-4 py-3 text-sm font-bold text-background-dark transition-opacity hover:opacity-8x`x0">
            <svg
              aria-hidden="true"
              className="size-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                fillRule="evenodd"
              ></path>
            </svg>
            Sign up with GitHub
          </button>
          <div className="relative my-8">
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center"
            >
              <div className="w-full border-t border-slate-800"></div>
            </div>
            <div className="relative flex justify-center text-sm uppercase">
              <span className="bg-background-dark px-4 text-slate-500 font-medium tracking-widest">
                or
              </span>
            </div>
          </div>
          <form action="#" className="space-y-5">
            <div>
              <label
                className="block text-sm font-medium text-slate-300 mb-1.5"
                htmlFor="email"
              >
                Email address
              </label>
              <input
                className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-3 text-white placeholder-slate-500 outline-none ring-primary/30 transition-all focus:border-primary focus:ring-4"
                id="email"
                name="email"
                placeholder="dev@example.com"
                type="email"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  className="block text-sm font-medium text-slate-300 mb-1.5"
                  htmlFor="password"
                >
                  Password
                </label>
                <input
                  className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-3 text-white placeholder-slate-500 outline-none ring-primary/30 transition-all focus:border-primary focus:ring-4"
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  type="password"
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium text-slate-300 mb-1.5"
                  htmlFor="confirm-password"
                >
                  Confirm Password
                </label>
                <input
                  className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-3 text-white placeholder-slate-500 outline-none ring-primary/30 transition-all focus:border-primary focus:ring-4"
                  id="confirm-password"
                  name="confirm-password"
                  placeholder="••••••••"
                  type="password"
                />
              </div>
            </div>
            <div className="flex items-start gap-3 py-2">
              <div className="flex h-5 items-center">
                <input
                  className="size-4 rounded border-slate-700 bg-slate-800 text-primary focus:ring-primary focus:ring-offset-background-dark"
                  id="terms"
                  name="terms"
                  type="checkbox"
                />
              </div>
              <div className="text-sm">
                <label className="text-slate-400" htmlFor="terms">
                  I agree to the
                  <a
                    className="text-primary hover:underline font-medium"
                    href="#"
                  >
                    Terms of Service
                  </a>
                  and
                  <a
                    className="text-primary hover:underline font-medium"
                    href="#"
                  >
                    Privacy Policy
                  </a>
                  .
                </label>
              </div>
            </div>
            <button
              className="w-full rounded-lg bg-primary/20 border border-primary/40 px-4 py-3 text-sm font-bold text-primary hover:text-white transition-all hover:bg-primary hover:text-background-dark"
              type="submit"
            >
              Create Account
            </button>
          </form>
          <p className="mt-10 text-center text-sm text-slate-400">
            Already have an account?
            <a
              className="font-bold text-primary hover:text-primary/80 transition-colors"
              href="/login"
            >
              Sign in
            </a>
          </p>
        </div>
        <footer className="mt-auto pt-10 text-center lg:text-left">
          <p className="text-[12px] text-slate-600 font-medium">
            © 2026 AI Repo Reviewer Inc. Crafted for developers. By TT
          </p>
        </footer>
      </div>
    </div>
  );
}
