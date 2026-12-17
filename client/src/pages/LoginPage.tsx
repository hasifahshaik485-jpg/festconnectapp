import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Eye, EyeOff, KeyRound, Sparkles } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(8, 'Your password should be at least 8 characters.'),
});
type LoginValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: 'ananya@festconnect.in', password: 'FestConnectDemo' },
  });

  async function onSubmit(values: LoginValues) {
    setLoading(true);
    setFormError('');
    try {
      await signIn(values);
      const destination = (location.state as { from?: string } | null)?.from ?? '/';
      navigate(destination);
    } catch (reason) {
      setFormError(reason instanceof Error ? reason.message : 'We could not sign you in. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page route-view">
      <div className="auth-art">
        <div className="auth-art-top"><span className="auth-orbit"><Sparkles size={18} /></span><span>THE CITY IS BETTER TOGETHER</span></div>
        <div className="auth-art-copy"><span>MEET ME<br />OUT THERE.</span><p>For the little plans<br />that turn into big stories.</p></div>
        <div className="auth-art-image"><img src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=85" alt="A crowd enjoying a live music event" /><span>GOOD PEOPLE. GOOD PLANS.</span></div>
        <div className="auth-art-bottom"><span>12°58′ N &nbsp; 77°35′ E</span><span>BENGALURU, INDIA</span></div>
      </div>
      <section className="auth-form-side">
        <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <span className="auth-form-kicker"><KeyRound size={14} /> ORGANIZER ACCESS</span>
          <h1>Welcome <em>back.</em></h1>
          <p className="auth-subtitle">Sign in to find your people and make plans happen.</p>
          <label className="form-field"><span>Email address</span><input type="email" autoComplete="email" {...register('email')} aria-invalid={Boolean(errors.email)} placeholder="you@example.com" />{errors.email && <span className="field-error" role="alert">{errors.email.message}</span>}</label>
          <label className="form-field"><span>Password</span><div className="password-wrap"><input type={showPassword ? 'text' : 'password'} autoComplete="current-password" {...register('password')} aria-invalid={Boolean(errors.password)} /><button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>{errors.password && <span className="field-error" role="alert">{errors.password.message}</span>}</label>
          {formError && <p className="form-submit-error" role="alert">{formError}</p>}
          <button type="submit" className="button button-primary auth-submit" disabled={loading}>{loading ? 'Signing you in…' : <>Sign in to FestConnect <ArrowRight size={16} /></>}</button>
          <div className="auth-divider"><span />A GOOD PLACE TO START<span /></div>
          <p className="auth-create">New to FestConnect? <Link to="/register">Create an account <ArrowRight size={14} /></Link></p>
          <p className="auth-footnote">Demo sign-in: <strong>ananya@festconnect.in</strong> · <strong>FestConnectDemo</strong></p>
        </form>
      </section>
    </main>
  );
}
