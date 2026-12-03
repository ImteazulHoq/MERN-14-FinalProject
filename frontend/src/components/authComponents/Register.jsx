import { ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { userRegisterApi } from "../../features/actions/AuthActions";
import { setError } from "../../features/reducers/authSlice";

const fields = [
  { name: "fullName", label: "Full name", autoComplete: "name" },
  { name: "username", label: "Username", autoComplete: "username" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "mobile", label: "Mobile number (10 digits)", type: "tel", autoComplete: "tel", pattern: /^\d{10}$/ },
  { name: "password", label: "Password", type: "password", autoComplete: "new-password", minLength: 8 },
];
const Register = ({ setToggle }) => {
  const dispatch = useDispatch();
  const error = useSelector((state) => state.auth.isError);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  return (
    <section className="auth-form-wrap register-form" aria-labelledby="register-heading">
      <div className="auth-form-heading"><span className="eyebrow">JOIN THE COMMUNITY</span><h1 id="register-heading">Make yourself at home.</h1><p>Create an account and find your people.</p></div>
      <form onSubmit={handleSubmit((data) => dispatch(userRegisterApi(data)))} className="auth-form">
        {fields.map(({ name, label, type = "text", autoComplete, minLength, pattern }) => <div className="field" key={name}><label htmlFor={`register-${name}`}>{label}</label><input id={`register-${name}`} type={type} autoComplete={autoComplete} placeholder={name === "password" ? "At least 8 characters" : label} {...register(name, { required: `${label} is required.`, ...(minLength && { minLength: { value: minLength, message: "Password must be at least 8 characters." } }), ...(pattern && { pattern: { value: pattern, message: "Enter a 10-digit mobile number." } }) })} aria-invalid={!!errors[name]} />{errors[name] && <span role="alert" className="field-error">{errors[name].message}</span>}</div>)}
        {error && <p role="alert" className="field-error">{error}</p>}
        <button disabled={isSubmitting} className="primary-button" type="submit">{isSubmitting ? "Signing up..." : "Create account"}<ArrowRight size={18} /></button>
      </form>
      <p className="auth-switch">Already have an account? <button type="button" onClick={() => { dispatch(setError(null)); setToggle(true); }}>Log in</button></p>
    </section>
  );
};
export default Register;
