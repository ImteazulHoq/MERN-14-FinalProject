import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { userRegisterApi } from "../../features/actions/AuthActions";
import { setError } from "../../features/reducers/authSlice";

const fields = [
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "password", label: "Password", type: "password", autoComplete: "new-password", minLength: 8 },
  { name: "mobile", label: "Mobile number (10 digits)", type: "tel", autoComplete: "tel", pattern: /^\d{10}$/ },
  { name: "fullName", label: "Full name", autoComplete: "name" },
  { name: "username", label: "Username", autoComplete: "username" },
];
const Register = ({ setToggle }) => {
  const dispatch = useDispatch();
  const error = useSelector((state) => state.auth.isError);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  return (
    <main className="flex flex-col min-h-screen items-center justify-center bg-black px-4 py-8">
      <div className="w-full max-w-xs bg-zinc-900 border border-zinc-700 rounded-lg p-8">
        <h1 className="text-4xl font-serif font-bold text-white text-center mb-6">Instagram</h1>
        <p className="text-zinc-300 text-center mb-4">Sign up to see photos and videos from your friends.</p>
        <form onSubmit={handleSubmit((data) => dispatch(userRegisterApi(data)))} className="flex flex-col gap-3">
          {fields.map(({ name, label, type = "text", autoComplete, minLength, pattern }) => <div key={name}>
            <label className="sr-only" htmlFor={`register-${name}`}>{label}</label>
            <input id={`register-${name}`} type={type} autoComplete={autoComplete} placeholder={label} {...register(name, { required: `${label} is required.`, ...(minLength && { minLength: { value: minLength, message: "Password must be at least 8 characters." } }), ...(pattern && { pattern: { value: pattern, message: "Enter a 10-digit mobile number." } }) })} className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-white placeholder-zinc-400" />
            {errors[name] && <span role="alert" className="text-red-400 text-sm">{errors[name].message}</span>}
          </div>)}
          {error && <p role="alert" className="text-red-400 text-sm">{error}</p>}
          <button disabled={isSubmitting} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-semibold mt-1 disabled:opacity-50" type="submit">{isSubmitting ? "Signing up..." : "Sign up"}</button>
        </form>
      </div>
      <div className="w-full max-w-xs bg-zinc-900 border border-zinc-700 rounded-lg p-6 mt-4 text-center text-zinc-300 text-sm">
        Have an account? <button type="button" onClick={() => { dispatch(setError(null)); setToggle(true); }} className="text-blue-400 font-semibold">Log in</button>
      </div>
    </main>
  );
};
export default Register;
