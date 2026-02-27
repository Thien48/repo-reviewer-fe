import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import PasswordInput from "@/components/ui/PasswordInput";
export default function LoginPage() {
  return (
    <>
      <div className="relative flex min-h-screen w-full overflow-hidden">
        <div className="hidden lg:flex lg:w-[60%] flex-col justify-center p-16 relative bg-[linear-gradient(135deg,rgba(19,200,236,0.05)_0%,rgba(16,31,34,1)_100%)] border-r border-slate-800/50">
          <div className="relative z-10 max-w-2xl">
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
              <span className="text-2xl font-bold tracking-tight text-slate-100">
                AI Repo Reviewer
              </span>
            </div>
            <h1 className="text-6xl font-black text-white leading-tight mb-6">
              Code smarter,
              <br />
              <span className="text-primary">not harder.</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-lg mb-12 leading-relaxed">
              Get instant, AI-powered architectural insights and security
              reviews for your repositories. Bridge the gap between development
              and perfection.
            </p>
            <div className="rounded-xl bg-slate-900/50 p-6 border border-slate-700/50 relative overflow-hidden group">
              <div className="flex gap-2 mb-4">
                <div className="size-3 rounded-full bg-red-500/50"></div>
                <div className="size-3 rounded-full bg-yellow-500/50"></div>
                <div className="size-3 rounded-full bg-green-500/50"></div>
              </div>
              <div className="font-mono text-sm space-y-2 text-slate-300">
                <div className="flex gap-4">
                  <span className="text-slate-600 w-4 text-right">1</span>
                  <span className="text-purple-400">async function</span>{" "}
                  <span className="text-blue-400">processRepo</span>(id) &#123;
                </div>
                <div className="flex gap-4">
                  <span className="text-slate-600 w-4 text-right">2</span>  
                  <span className="text-purple-400">const</span> data ={" "}
                  <span className="text-purple-400">await</span> fetch(id);
                </div>
                <div className="flex gap-4 bg-primary/10 border-l-2 border-primary -mx-6 px-6 py-1">
                  <span className="text-slate-600 w-4 text-right">3</span>  
                  <span className="text-green-400">
                    {" "}
                    AI review suggested optimization here
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-slate-600 w-4 text-right">4</span>  
                  <span className="text-purple-400">return</span> data.
                  <span className="text-yellow-400">map</span>(i =&gt; i.
                  <span className="text-blue-300">hash</span>);
                </div>
                <div className="flex gap-4">
                  <span className="text-slate-600 w-4 text-right">5</span>
                    &#125;
                </div>
              </div>
              <div className="absolute right-8 top-1/2 -translate-y-1/2 backdrop-blur-md bg-[rgba(16,31,34,0.8)] border border-[rgba(19,200,236,0.1)] p-4 rounded-lg shadow-2xl  max-w-60">
                <div className="flex items-center gap-2 mb-2">
                  <AutoAwesomeIcon className=" text-primary text-sm" />
                  <span className="text-xs font-bold text-primary uppercase tracking-widest">
                    AI Insight
                  </span>
                </div>
                <p className="text-xs text-slate-200 leading-normal">
                  Security risk: Unvalidated repository ID detected. Consider
                  adding a schema validation layer.
                </p>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none"></div>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-6 bg-background dark:bg-background">
          <div className="w-full max-w-md">
            <div className="lg:hidden flex items-center justify-center gap-3 mb-10">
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
              <span className="text-xl font-bold tracking-tight text-white">
                AI Repo Reviewer
              </span>
            </div>
            <div className="mb-10 text-center lg:text-left">
              <h2 className="text-3xl font-bold text-white mb-2">
                Welcome back
              </h2>
              <p className="text-slate-400">
                Please enter your details to sign in.
              </p>
            </div>
            <button className="w-full flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-background font-bold py-3.5 px-4 rounded-lg transition-all transform active:scale-[0.98] mb-8">
              <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path>
              </svg>
              Sign in with GitHub
            </button>
            <div className="relative flex items-center justify-center mb-8">
              <div className="w-full border-t border-slate-800"></div>
              <span className="absolute px-4 bg-background text-xs text-slate-500 uppercase tracking-widest">
                Or sign in with email
              </span>
            </div>
            <form action="#" className="space-y-5" method="POST">
              <div>
                <label
                  className="block text-sm font-medium text-slate-300 mb-1.5"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <input
                  className="w-full bg-slate-900 border border-slate-800 text-slate-100 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-slate-600"
                  id="email"
                  name="email"
                  placeholder="developer@company.com"
                  required={true}
                  type="email"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    className="block text-sm font-medium text-slate-300"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <a
                    className="text-xs font-semibold text-primary hover:underline transition-all"
                    href="#"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative group">
                  <PasswordInput />
                </div>
              </div>
              <div className="flex items-center gap-2 py-2">
                <input
                  className="size-4 rounded border-slate-800 bg-slate-900 text-primary focus:ring-primary/50"
                  id="remember"
                  type="checkbox"
                />
                <label className="text-sm text-slate-400" htmlFor="remember">
                  Stay signed in for 30 days
                </label>
              </div>
              <button
                className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-3.5 px-4 rounded-lg border border-slate-700 transition-all transform active:scale-[0.98]"
                type="submit"
              >
                Sign In
              </button>
            </form>
            <p className="mt-10 text-center text-slate-400">
              Don&apos;t have an account?
              <a
                className="text-primary font-bold hover:underline transition-all"
                href="/register"
              >
                Create an account
              </a>
            </p>
          </div>
          <footer className="mt-20 flex gap-6 text-xs text-slate-600">
            <a className="hover:text-slate-400" href="#">
              Terms of Service
            </a>
            <a className="hover:text-slate-400" href="#">
              Privacy Policy
            </a>
            <a className="hover:text-slate-400" href="#">
              Security
            </a>
          </footer>
        </div>
      </div>
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] pointer-events-none"></div>
    </>
  );
}
