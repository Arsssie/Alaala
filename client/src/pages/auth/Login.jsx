import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const GoogleIcon = () => (
  <svg viewBox="0 0 48 48" className="size-4" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.700 2.400 30.300 0 24 0 14.600 0 6.500 5.400 2.600 13.200l7.800 6.100C12.300 13.600 17.700 9.500 24 9.500z" />
    <path fill="#4285F4" d="M46.500 24.500c0-1.600-.1-3.100-.4-4.500H24v9h12.700c-.6 3-2.300 5.500-4.800 7.200l7.500 5.800c4.400-4.100 7.100-10.100 7.100-17.500z" />
    <path fill="#FBBC05" d="M10.400 28.700A14.500 14.500 0 0 1 9.500 24c0-1.600.3-3.200.9-4.700l-7.800-6.100A24 24 0 0 0 0 24c0 3.900.9 7.500 2.600 10.800l7.800-6.100z" />
    <path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.500-5.800c-2.100 1.400-4.800 2.300-8.400 2.300-6.300 0-11.700-4.100-13.600-9.800l-7.800 6.100C6.500 42.600 14.600 48 24 48z" />
  </svg>
);

const glassInput =
  "w-full rounded-xl border border-white/50 bg-white/70 px-3 py-2.5 text-sm text-ink placeholder:text-muted outline-none focus:border-white focus:bg-white/90";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e) => {
    e.preventDefault();
    navigate("/home"); 
  };

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden bg-gradient-to-br from-plum via-[#8c0f58] to-crimson p-6">
      <div className="absolute -left-24 -top-24 size-96 rounded-full bg-sun/80 blur-3xl" />
      <div className="absolute -bottom-32 -right-10 size-[30rem] rounded-full bg-tangerine/80 blur-3xl" />
      <div className="absolute left-1/2 top-1/4 size-72 -translate-x-1/2 rounded-full bg-crimson/70 blur-3xl" />

      {/* floating glass shapes */}
      <div className="absolute left-[8%] top-[18%] size-40 rotate-12 rounded-[2rem] border border-white/30 bg-white/10 shadow-xl backdrop-blur-md" />
      <div className="absolute bottom-[14%] left-[16%] size-56 -rotate-6 rounded-full border border-white/25 bg-white/10 shadow-xl backdrop-blur-md" />
      <div className="absolute right-[10%] top-[12%] h-64 w-44 rotate-6 rounded-[2.5rem] border border-white/30 bg-white/10 shadow-xl backdrop-blur-md" />
      <div className="absolute bottom-[10%] right-[18%] size-32 rotate-45 rounded-3xl border border-white/25 bg-white/10 shadow-xl backdrop-blur-md" />

      {/* login card */}
      <main className="relative z-10 w-full max-w-sm rounded-3xl border border-white/40 bg-white/20 p-8 shadow-2xl backdrop-blur-2xl">
        <h1 className="mb-6 text-center font-script text-5xl text-white drop-shadow">Alaala</h1>

        <button type="button" onClick={() => navigate("/home")}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/50 bg-white/80 py-2.5 text-sm font-medium text-ink hover:bg-white">
          <GoogleIcon /> Continue with Google
        </button>

        <div className="my-5 flex items-center gap-3 text-xs text-white/80">
          <span className="h-px flex-1 bg-white/40" /> or <span className="h-px flex-1 bg-white/40" />
        </div>

        <form onSubmit={submit} className="flex flex-col gap-4">
          <input className={glassInput} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <div>
            <input className={glassInput} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <a href="#" className="mt-1 block text-right text-xs text-white/90 hover:underline">Forgot password?</a>
          </div>
          <button type="submit" className="rounded-xl bg-sun py-2.5 text-sm font-semibold text-ink shadow hover:brightness-95">Login</button>
        </form>

        <p className="mt-6 text-center text-xs text-white/80">
         Link for the admin <Link to="/home" className="underline">user</Link> &middot; <Link to="/admin" className="underline">admin</Link>
        </p>
      </main>
    </div>
  );
}
