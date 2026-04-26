import { Link, useNavigate, useLocation } from "react-router-dom";
import { FormEvent } from "react";
import { toast } from "sonner";

const Auth = ({ mode }: { mode: "login" | "register" }) => {
  const isLogin = mode === "login";
  const navigate = useNavigate();
  const { pathname } = useLocation();
  // re-render when route mode changes
  void pathname;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    toast.success(isLogin ? "Welcome back." : "Account created.");
    navigate("/");
  };

  return (
    <div className="container-narrow py-20 md:py-28 max-w-md">
      <div className="text-center mb-10">
        <p className="eyebrow mb-3">Account</p>
        <h1 className="font-serif text-4xl md:text-5xl">{isLogin ? "Sign in" : "Create account"}</h1>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        {!isLogin && (
          <label className="block">
            <span className="eyebrow block mb-2">Name</span>
            <input required className="w-full bg-transparent border-b border-foreground/30 py-2 text-sm font-light outline-none focus:border-foreground" />
          </label>
        )}
        <label className="block">
          <span className="eyebrow block mb-2">Email</span>
          <input type="email" required className="w-full bg-transparent border-b border-foreground/30 py-2 text-sm font-light outline-none focus:border-foreground" />
        </label>
        <label className="block">
          <span className="eyebrow block mb-2">Password</span>
          <input type="password" required minLength={6} className="w-full bg-transparent border-b border-foreground/30 py-2 text-sm font-light outline-none focus:border-foreground" />
        </label>

        <button type="submit" className="w-full py-4 bg-foreground text-background text-xs uppercase tracking-[0.25em] hover:bg-gold-deep transition-colors">
          {isLogin ? "Sign in" : "Create account"}
        </button>
      </form>

      <p className="text-center text-sm font-light text-muted-foreground mt-8">
        {isLogin ? (
          <>New to Aurum? <Link to="/register" className="link-underline text-foreground">Create an account</Link></>
        ) : (
          <>Have an account? <Link to="/login" className="link-underline text-foreground">Sign in</Link></>
        )}
      </p>
    </div>
  );
};

export default Auth;
