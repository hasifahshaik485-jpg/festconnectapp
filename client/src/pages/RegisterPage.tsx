import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Tell us your name (at least 2 characters).'),
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(8, 'Choose a password with at least 8 characters.'),
  confirmPassword: z.string(),
}).refine((value) => value.password === value.confirmPassword, {
  path: ['confirmPassword'],
  message: 'Those passwords don’t match yet.',
});
type RegisterValues = z.infer<typeof registerSchema>;

export function RegisterPage() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  async function onSubmit({ name, email, password }: RegisterValues) {
    setLoading(true);
    setFormError('');
    try {
      await signUp({ name, email, password });
      navigate('/');
    } catch (reason) {
      setFormError(reason instanceof Error ? reason.message : 'We could not create your account.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page register-page route-view">
      <div className="auth-art">
        <div className="auth-art-top"><span className="auth-orbit"><Sparkles size={18} /></span><span>YOUR NEXT CHAPTER STARTS HERE</span></div>
        <div className="auth-art-copy"><span>FIND YOUR<br />FAVOURITE<br /><em>EVERYTHING.</em></span><p>A city full of stories.<br />Come be part of one.</p></div>
        <div className="auth-art-image"><img src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=85" alt="Friends sharing a meal together" /><span>THERE’S A PLACE FOR YOU.</span></div>
        <div className="auth-art-bottom"><span>12°58′ N &nbsp; 77°35′ E</span><span>BENGALURU, INDIA</span></div>
      </div>
      <section className="auth-form-side">
        <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <Link className="back-link auth-back" to="/login"><ArrowLeft size={15} /> Back to sign in</Link>
          <span className="auth-form-kicker"><Sparkles size={14} /> JOIN THE NEIGHBOURHOOD</span>
          <h1>Make yourself <em>at home.</em></h1>
          <p className="auth-subtitle">Create your account and find your kind of Bengaluru.</p>
          <label className="form-field"><span>Your name</span><input autoComplete="name" {...register('name')} aria-invalid={Boolean(errors.name)} placeholder="Ananya Rao" />{errors.name && <span className="field-error" role="alert">{errors.name.message}</span>}</label>
          <label className="form-field"><span>Email address</span><input type="email" autoComplete="email" {...register('email')} aria-invalid={Boolean(errors.email)} placeholder="you@example.com" />{errors.email && <span className="field-error" role="alert">{errors.email.message}</span>}</label>
          <label className="form-field"><span>Password</span><input type="password" autoComplete="new-password" {...register('password')} aria-invalid={Boolean(errors.password)} placeholder="At least 8 characters" />{errors.password && <span className="field-error" role="alert">{errors.password.message}</span>}</label>
          <label className="form-field"><span>Confirm password</span><input type="password" autoComplete="new-password" {...register('confirmPassword')} aria-invalid={Boolean(errors.confirmPassword)} placeholder="One more time" />{errors.confirmPassword && <span className="field-error" role="alert">{errors.confirmPassword.message}</span>}</label>
          {formError && <p className="form-submit-error" role="alert">{formError}</p>}
          <button type="submit" className="button button-primary auth-submit" disabled={loading}>{loading ? 'Making your account…' : <>Create your FestConnect account <ArrowRight size={16} /></>}</button>
          <p className="auth-create">Already one of us? <Link to="/login">Sign in <ArrowRight size={14} /></Link></p>
        </form>
      </section>
    </main>
  );
}
