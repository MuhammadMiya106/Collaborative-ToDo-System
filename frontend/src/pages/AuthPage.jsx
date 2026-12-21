import { useState } from 'react';
import { Navigate, Link, useNavigate } from 'react-router-dom';
import {
    Check,
    CircleCheck,
    ListTodo,
    LockKeyhole,
    Sparkles
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

export default function AuthPage({ mode }) {
    const signup = mode === 'signup';
    const { user, authenticate } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: '',
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    if (user) return <Navigate to="/dashboard" replace />;

    async function submit(e) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await authenticate(mode, form);
            navigate('/dashboard', { replace: true });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="auth-shell">
            <aside className="auth-aside">
                <div className="brand brand-light">
                    <span className="brand-mark">
                        <ListTodo size={21} />
                    </span>
                    taskflow
                </div>

                <div className="aside-copy">
                    <span className="pill">
                        <Sparkles size={13} />
                        A clearer way to work
                    </span>

                    <h1>
                        Make room for
                        <br />
                        <em>what matters.</em>
                    </h1>

                    <p>
                        One calm space for all the things you want to get done.
                        Plan your day, find your focus, and keep moving.
                    </p>

                    <div className="aside-points">
                        <span>
                            <Check size={16} />
                            Keep every task in one place
                        </span>

                        <span>
                            <Check size={16} />
                            Build momentum, one task at a time
                        </span>

                        <span>
                            <Check size={16} />
                            Pick up right where you left off
                        </span>
                    </div>
                </div>

                <div className="aside-footer">
                    A little more focus. A lot less friction.
                </div>
            </aside>

            <section className="auth-main">
                <div className="auth-card">
                    <div className="mobile-brand brand">
                        <span className="brand-mark">
                            <ListTodo size={20} />
                        </span>
                        taskflow
                    </div>

                    <div className="auth-icon">
                        <LockKeyhole size={20} />
                    </div>

                    <span className="eyebrow">
                        YOUR PERSONAL WORKSPACE
                    </span>

                    <h2>
                        {signup ? 'Create your account' : 'Welcome back'}
                    </h2>

                    <p className="muted">
                        {signup
                            ? 'Start turning your plans into progress.'
                            : 'Sign in to pick up where you left off.'}
                    </p>

                    {error && (
                        <div className="notice error" role="alert">
                            {error}
                        </div>
                    )}

                    <form onSubmit={submit} className="auth-form">
                        {signup && (
                            <label>
                                Full name
                                <input
                                    value={form.name}
                                    onChange={e => setForm({
                                        ...form,
                                        name: e.target.value
                                    })}
                                    placeholder="Your name"
                                    autoComplete="name"
                                    minLength="2"
                                    maxLength="60"
                                    required
                                />
                            </label>
                        )}

                        <label>
                            Email address
                            <input
                                type="email"
                                value={form.email}
                                onChange={e => setForm({
                                    ...form,
                                    email: e.target.value
                                })}
                                placeholder="you@example.com"
                                autoComplete="email"
                                required
                            />
                        </label>

                        <label>
                            Password
                            <input
                                type="password"
                                value={form.password}
                                onChange={e => setForm({
                                    ...form,
                                    password: e.target.value
                                })}
                                placeholder={
                                    signup
                                        ? 'At least 8 characters'
                                        : 'Enter your password'
                                }
                                autoComplete={
                                    signup
                                        ? 'new-password'
                                        : 'current-password'
                                }
                                minLength={signup ? 8 : 1}
                                required
                            />
                        </label>

                        <button
                            className="btn btn-primary btn-wide"
                            disabled={loading}
                        >
                            {loading
                                ? 'Please wait…'
                                : signup
                                    ? 'Create account'
                                    : 'Sign in'}
                            <span>→</span>
                        </button>
                    </form>

                    <p className="auth-switch">
                        {signup
                            ? 'Already have an account?'
                            : 'New to Taskflow?'}
                        {' '}
                        <Link to={signup ? '/login' : '/signup'}>
                            {signup ? 'Sign in' : 'Create an account'}
                        </Link>
                    </p>

                    <div className="secure-note">
                        <CircleCheck size={15} />
                        Your workspace is private and protected.
                    </div>
                </div>
            </section>
        </main>
    );
}