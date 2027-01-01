import { useForm } from "react-hook-form";
import { User, Mail, Lock, ArrowRight, Send, Users, Clock, CheckCheck } from "lucide-react";

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleRegister = (data) => {
    console.log(data);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-100 p-6">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl bg-white">
        {/* LEFT: FORM PANEL */}
        <div className="flex flex-col justify-center px-8 py-12 md:px-14">
          <div className="mb-10">
            <span className="text-xl font-semibold tracking-tight">
              <span className="text-blue-600">D</span>
              <span className="text-slate-800">RAFTON</span>
            </span>
          </div>

          <h1 className="text-2xl font-semibold text-slate-900 mb-1">
            Create your free account
          </h1>
          <p className="text-sm text-slate-500 mb-8">
            Already have an account?{" "}
            <a href="#" className="text-blue-600 font-medium hover:underline">
              Log in
            </a>
          </p>

          <form
            className="flex flex-col gap-4"
            onSubmit={handleSubmit(handleRegister)}
          >
            <div>
              <div className="relative">
                <input
                  type="text"
                  className={`w-full rounded-xl border bg-slate-50 px-4 py-3 pr-11 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                    errors.name
                      ? "border-red-300 focus:border-red-400 focus:ring-red-500/10"
                      : "border-slate-200 focus:border-blue-500 focus:ring-blue-500/10"
                  }`}
                  placeholder="Full Name"
                  {...register("name", { required: true })}
                />
                <User className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              </div>
              {errors.name && (
                <p className="mt-1 text-xs text-red-500">Full name is required</p>
              )}
            </div>

            <div>
              <div className="relative">
                <input
                  type="email"
                  className={`w-full rounded-xl border bg-slate-50 px-4 py-3 pr-11 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                    errors.email
                      ? "border-red-300 focus:border-red-400 focus:ring-red-500/10"
                      : "border-slate-200 focus:border-blue-500 focus:ring-blue-500/10"
                  }`}
                  placeholder="Email Address"
                  {...register("email", { required: true })}
                />
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">Email is required</p>
              )}
            </div>

            <div>
              <div className="relative">
                <input
                  type="password"
                  className={`w-full rounded-xl border bg-slate-50 px-4 py-3 pr-11 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                    errors.password
                      ? "border-red-300 focus:border-red-400 focus:ring-red-500/10"
                      : "border-slate-200 focus:border-blue-500 focus:ring-blue-500/10"
                  }`}
                  placeholder="Password"
                  {...register("password", { required: true, minLength: 6 })}
                />
                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-500">
                  Password must be at least 6 characters
                </p>
              )}
            </div>

            <button
              type="submit"
              className="mt-2 w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-medium text-white shadow-lg shadow-blue-500/20 transition-all duration-200 hover:bg-blue-700 hover:-translate-y-0.5 active:translate-y-0"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* <div className="mt-10 flex items-center gap-4 text-xs text-slate-400">
            <span className="h-px flex-1 bg-slate-200" />
            Sign up with
            <span className="h-px flex-1 bg-slate-200" />
          </div> */}

          {/* <div className="mt-4 flex justify-center gap-6 text-sm">
            <a href="#" className="text-slate-500 hover:text-blue-600 font-medium">
              Facebook
            </a>
            <a href="#" className="text-slate-500 hover:text-blue-600 font-medium">
              Twitter
            </a>
            <a href="#" className="text-slate-500 hover:text-blue-600 font-medium">
              Google
            </a>
          </div> */}
        </div>

        {/* RIGHT: ILLUSTRATION PANEL */}
        <div className="relative hidden md:flex flex-col justify-between bg-gradient-to-br from-indigo-900 via-indigo-800 to-violet-900 px-12 py-12 overflow-hidden">
          {/* decorative dot grid */}
          <div
            className="absolute right-8 top-24 h-28 w-28 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "10px 10px",
            }}
          />

          <div className="relative z-10">
            <h2 className="text-2xl font-semibold text-white mb-2">
              Send emails on autopilot
            </h2>
            <p className="text-sm text-indigo-200 max-w-xs">
              Reach up to 30 recipients in a single batch, automatically,
              without touching your inbox.
            </p>
          </div>

          {/* illustration */}
          <div className="relative z-10 flex-1 flex items-center justify-center">
            <div className="relative">
              <div className="h-40 w-40 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/10">
                <Send className="h-16 w-16 text-white" strokeWidth={1.5} />
              </div>

              <div className="absolute -left-20 top-2 flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 px-3 py-2">
                <Users className="h-4 w-4 text-cyan-300" />
                <span className="text-xs text-white/80">30 recipients</span>
              </div>

              <div className="absolute -right-16 -bottom-4 flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 px-3 py-2">
                <Clock className="h-4 w-4 text-emerald-300" />
                <span className="text-xs text-white/80">Scheduled</span>
              </div>

              <div className="absolute -left-12 -bottom-10 flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 px-3 py-2">
                <CheckCheck className="h-4 w-4 text-blue-300" />
                <span className="text-xs text-white/80">Delivered</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-xs text-indigo-300">
            <span>© 2026 Drafton. All rights reserved.</span>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white">
                Privacy
              </a>
              <a href="#" className="hover:text-white">
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}