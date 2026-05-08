import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import logo from '../assets/wealthroots-logo-final.jpeg';

export default function Signup() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { signup, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const success = await signup(email, password, fullName);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Signup failed. Email might already be in use.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-[100px] -z-10"></div>

      <div className="bg-surface rounded-3xl shadow-ambient border border-outline-variant/30 p-10 w-full max-w-md relative z-10 backdrop-blur-xl">
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-0 mb-0">
            <img src={logo} alt="WealthRoots Logo" className="w-12 h-12 object-contain" style={{ backgroundColor: 'transparent', background: 'transparent', border: 'none', boxShadow: 'none' }} />
            <span className="text-2xl font-black tracking-tighter text-on-surface">WealthRoots</span>
          </Link>
          <h1 className="text-3xl font-bold text-on-surface">Create account</h1>
          <p className="text-on-surface-variant mt-2">Start your journey to financial peace.</p>
        </div>

        {error && (
          <div className="bg-error/10 border border-error/20 text-error px-4 py-3 rounded-xl text-sm mb-6">
            {error}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSignup}>
          <div>
            <label className="block text-sm font-bold mb-2 text-on-surface">Full Name</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="input-field"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2 text-on-surface">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              placeholder="name@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2 text-on-surface">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
              placeholder="Min. 6 characters"
            />
          </div>

          <button type="submit" disabled={isLoading} className="btn-primary w-full">
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Creating...
              </span>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        <p className="text-center text-sm text-on-surface-variant mt-8">
          Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
