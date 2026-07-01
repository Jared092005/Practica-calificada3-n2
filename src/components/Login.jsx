import { useState, useContext } from "react";
import { UserContext } from "../contexts/UserContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useContext(UserContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = [
      {
        name: "Eliseo",
        email: "eliseoborja26@gmail.com",
        role: "Admin",
        password: "hola1234",
        avatar: "👤",
      },
    ];

    if (email === users[0].email && password === users[0].password) {
      login(email, password, users[0].name, users[0].role, users[0].avatar);
      navigate("/dashboard");
    }
  };
  return (
    <>
      <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 md:px-12">
        <div className="mx-auto w-full max-w-md rounded-4xl border border-slate-200/80 bg-white p-6 shadow-[0_35px_80px_-50px_rgba(15,23,42,0.35)] sm:p-8 md:max-w-xl">
          <div className="flex flex-col items-center gap-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#4731d8] shadow-lg shadow-violet-600/20">
              <span className="text-2xl font-bold text-white lg:hidden">
                🚀
              </span>
              <span className="hidden lg:block text-2xl font-bold text-white">
                ⚡
              </span>
            </div>

            <div>
              <h1 className="text-3xl font-semibold text-slate-950">
                Welcome back
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Please enter your details to sign in
              </p>
            </div>
          </div>

          <form className="mt-10 space-y-5" onSubmit={handleSubmit}>
            <label className="block text-sm font-medium text-slate-700">
              Email address
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              />
            </label>

            <label className="block text-sm font-medium text-slate-700">
              <div className="flex items-center justify-between">
                <span>Password</span>
                <button
                  type="button"
                  className="text-sm font-medium text-[#4731d8] transition hover:text-violet-700"
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative mt-3">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 pr-20 text-sm text-slate-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full px-3 py-1 text-sm font-medium text-slate-500 transition hover:text-slate-700"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </label>

            <div className="flex flex-col gap-4 ">
              <label className="inline-flex items-center gap-3 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                  className="h-4 w-4 rounded border-slate-300 text-[#4731d8] focus:ring-violet-500"
                />
                Remember for 30 days
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-3xl bg-[#4731d8] active:bg-[#5a46da] active:scale-90 duration-150 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 sm:w-auto"
              >
                Sign in
              </button>
            </div>
          </form>

          <div className="relative my-7 text-center">
            <div className="absolute inset-x-0 top-1/2 h-px bg-slate-200" />
            <p className="relative mx-auto inline-block bg-white px-4 text-[11px] uppercase text-slate-400">
              Or continue with
            </p>
          </div>

          <button
            type="button"
            className="flex w-full items-center justify-center gap-3 rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-700">
              G
            </span>
            Sign in with Google
          </button>

          <p className="mt-6 text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <a
              href="#"
              className="font-semibold text-[#4731d8] transition hover:text-violet-700"
            >
              Create an account
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
