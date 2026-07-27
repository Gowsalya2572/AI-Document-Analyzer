import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const AuthLayout = () => {
    return (
        <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center p-4">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md bg-[var(--surface)] rounded-2xl shadow-xl border border-[var(--line)] p-8"
            >
                <div className="text-center mb-8">
                    <Link to="/" className="text-2xl font-bold text-[var(--accent-ink)] bg-[var(--accent)] px-4 py-1 rounded-full inline-block">
                        AI Doc Analyzer
                    </Link>
                </div>
                <Outlet />
            </motion.div>
        </div>
    );
};

export default AuthLayout;
