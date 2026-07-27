import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        
        try {
            await register(name, email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to register');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-center mb-6 text-[var(--ink)]">Create an account</h2>
            
            {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">{error}</div>}
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-[var(--muted)] mb-1">Name</label>
                    <input 
                        type="text" 
                        required 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2 bg-[var(--bg)] border border-[var(--line)] rounded-lg focus:outline-none focus:ring-2 focus:ring-color-accent text-[var(--ink)]"
                        placeholder="John Doe"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-[var(--muted)] mb-1">Email</label>
                    <input 
                        type="email" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 bg-[var(--bg)] border border-[var(--line)] rounded-lg focus:outline-none focus:ring-2 focus:ring-color-accent text-[var(--ink)]"
                        placeholder="you@example.com"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-[var(--muted)] mb-1">Password</label>
                    <input 
                        type="password" 
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2 bg-[var(--bg)] border border-[var(--line)] rounded-lg focus:outline-none focus:ring-2 focus:ring-color-accent text-[var(--ink)]"
                        placeholder="••••••••"
                        minLength="6"
                    />
                </div>
                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-[var(--ink)] text-[var(--surface)] py-2 rounded-lg font-medium hover:bg-[var(--ink)]/90 transition-colors disabled:opacity-50"
                >
                    {loading ? 'Creating account...' : 'Create Account'}
                </button>
            </form>
            
            <p className="text-center mt-6 text-sm text-[var(--muted)]">
                Already have an account? <Link to="/login" className="text-[var(--ink)] font-medium hover:underline">Sign in</Link>
            </p>
        </div>
    );
};

export default Register;
