import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { loginUserApi } from "../../features/actions/AuthActions";
import { setError } from "../../features/reducers/authSlice";

const Login = ({ setToggle }) => {
  const dispatch = useDispatch();
  const error = useSelector((state) => state.auth.isError);
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  return (
    <section className="auth-form-wrap" aria-labelledby="login-heading">
      <div className="auth-form-heading"><span className="eyebrow">WELCOME BACK</span><h1 id="login-heading">Good to see you again.</h1><p>Log in to catch up with your people.</p></div>
      <form className="auth-form" onSubmit={handleSubmit((data) => dispatch(loginUserApi(data)))}>
        <div className="field"><label htmlFor="login-email">Email, username or phone</label><input id="login-email" autoComplete="username" placeholder="Enter your details" {...register("email", { required: "Enter your email, phone number or username." })} aria-invalid={!!errors.email} />{errors.email && <span role="alert" className="field-error">{errors.email.message}</span>}</div>
        <div className="field"><label htmlFor="login-password">Password</label><div className="password-field"><input id="login-password" autoComplete="current-password" type={showPassword ? "text" : "password"} placeholder="Enter your password" {...register("password", { required: "Enter your password." })} aria-invalid={!!errors.password} /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}>{showPassword ? <EyeOff size={19} /> : <Eye size={19} />}</button></div>{errors.password && <span role="alert" className="field-error">{errors.password.message}</span>}</div>
        {error && <p role="alert" className="field-error">{error}</p>}
        <button disabled={isSubmitting} className="primary-button" type="submit">{isSubmitting ? "Logging in..." : "Log in"}<ArrowRight size={18} /></button>
      </form>
      <p className="auth-switch">New around here? <button type="button" onClick={() => { dispatch(setError(null)); setToggle(false); }}>Create an account</button></p>
    </section>
  );
};
export default Login;
