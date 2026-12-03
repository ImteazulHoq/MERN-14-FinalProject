import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { loginUserApi } from "../../features/actions/AuthActions";
import { setError } from "../../features/reducers/authSlice";

const Login = ({ setToggle }) => {
  const dispatch = useDispatch();
  const error = useSelector((state) => state.auth.isError);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  return (
    <main className="flex flex-col min-h-screen items-center justify-center bg-black px-4">
      <div className="w-full max-w-xs bg-zinc-900 border border-zinc-700 rounded-lg p-8">
        <h1 className="text-4xl font-serif font-bold text-white text-center mb-6">Instagram</h1>
        <form className="flex flex-col gap-3" onSubmit={handleSubmit((data) => dispatch(loginUserApi(data)))}>
          <label className="sr-only" htmlFor="login-email">Phone number, username, or email</label>
          <input id="login-email" autoComplete="username" {...register("email", { required: "Enter your email, phone number or username." })} className="bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-white placeholder-zinc-400" placeholder="Phone number, username, or email" />
          {errors.email && <span role="alert" className="text-red-400 text-sm">{errors.email.message}</span>}
          <label className="sr-only" htmlFor="login-password">Password</label>
          <input id="login-password" autoComplete="current-password" type="password" {...register("password", { required: "Enter your password." })} className="bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-white placeholder-zinc-400" placeholder="Password" />
          {errors.password && <span role="alert" className="text-red-400 text-sm">{errors.password.message}</span>}
          {error && <p role="alert" className="text-red-400 text-sm">{error}</p>}
          <button disabled={isSubmitting} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-semibold mt-2 disabled:opacity-50" type="submit">{isSubmitting ? "Logging in..." : "Log in"}</button>
        </form>
      </div>
      <div className="w-full max-w-xs bg-zinc-900 border border-zinc-700 rounded-lg p-5 mt-4 text-center text-zinc-300 text-sm">
        Don&apos;t have an account? <button type="button" onClick={() => { dispatch(setError(null)); setToggle(false); }} className="text-blue-400 font-semibold">Sign up</button>
      </div>
    </main>
  );
};
export default Login;
