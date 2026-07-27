// import { Link } from 'react-router-dom';
// import { useAuth } from '../../hooks/useAuth';
// import { useTheme } from '../../context/ThemeContext';
// import { motion } from 'framer-motion';

// const Navbar = () => {
//     const { user, logout } = useAuth();
//     const { theme, toggleTheme } = useTheme();

//     return (
//         <nav className="sticky top-0 z-50 bg-[var(--nav)]/95 backdrop-blur-md border-b border-[var(--line)] px-6 py-4">
//             <div className="max-w-7xl mx-auto flex justify-between items-center">
//                 {/* Brand Logo */}
//                 <Link to="/" className="text-[var(--bg)] font-bold text-xl flex items-center gap-2 group">
//                     <div className="bg-[var(--accent)] text-[var(--accent-ink)] p-1.5 rounded-lg transition-transform group-hover:scale-105">
//                         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
//                     </div>
//                     <span className='text-[var(--accent)]'>AI DocAnalyzer</span>
//                 </Link>

//                 {/* Navigation Links (Desktop) */}
//                 <div className="hidden md:flex items-center gap-8">
//                     <a href="#features" className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-medium">Features</a>
//                     <a href="#how-it-works" className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-medium">How It Works</a>
//                     <a href="#ai-capabilities" className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-medium">AI Capabilities</a>
//                     <a href="#faq" className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-medium">FAQ</a>
//                 </div>


//                 {/* Right Actions */}
//                 <div className="flex items-center gap-4 md:gap-6">
//                     {/* Theme Toggle */}
//                     <button 
//                         onClick={toggleTheme}
//                         className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors p-2 rounded-full hover:bg-[var(--line)]/10"
//                         aria-label="Toggle Theme"
//                     >
//                         {theme === 'light' ? (
//                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
//                         ) : (
//                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
//                         )}
//                     </button>

//                     {user ? (
//                         <>
//                             <Link to="/dashboard" className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-medium hidden sm:block">Dashboard</Link>
//                             <button 
//                                 onClick={logout}
//                                 className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-medium"
//                             >
//                                 Logout
//                             </button>
//                         </>
//                     ) : (
//                         <>
//                             <Link to="/login" className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-medium hidden sm:block">Sign In</Link>
//                             <Link to="/register">
//                                 <motion.button 
//                                     whileHover={{ scale: 1.05 }}
//                                     whileTap={{ scale: 0.95 }}
//                                     className="bg-[var(--accent)] text-[var(--accent-ink)] px-5 py-2 rounded-full font-semibold shadow-lg hover:shadow-[var(--accent)]/20"
//                                 >
//                                     Get Started
//                                 </motion.button>
//                             </Link>
//                         </>
//                     )}
//                 </div>
//             </div>
//         </nav>
//     );
// };

// export default Navbar;


import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../context/ThemeContext';
import { motion } from 'framer-motion';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();

    return (
        <nav className="sticky top-0 z-50 bg-[var(--nav)]/95 backdrop-blur-md border-b border-[var(--line)] px-6 py-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                {/* Brand Logo */}
                <Link to="/" className="text-[var(--bg)] font-bold text-xl flex items-center gap-2 group">
                    <div className="bg-[var(--accent)] text-[var(--accent-ink)] p-1.5 rounded-lg transition-transform group-hover:scale-105">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                    </div>
                    <span className='text-[var(--accent)]'>AI DocAnalyzer</span>
                </Link>

                {/* Navigation Links (Desktop) - Only show when NOT logged in */}
                {!user && (
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#features" className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-medium">Features</a>
                        <a href="#how-it-works" className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-medium">How It Works</a>
                        <a href="#ai-capabilities" className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-medium">AI Capabilities</a>
                        <a href="#faq" className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-medium">FAQ</a>
                    </div>
                )}

                {/* Right Actions */}
                <div className="flex items-center gap-4 md:gap-6">
                    {/* Theme Toggle */}
                    <button 
                        onClick={toggleTheme}
                        className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors p-2 rounded-full hover:bg-[var(--line)]/10"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'light' ? (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
                        ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                        )}
                    </button>

                    {user ? (
                        <>
                            <Link to="/dashboard" className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-medium hidden sm:block">Dashboard</Link>
                            <button 
                                onClick={logout}
                                className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-medium"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors font-medium hidden sm:block">Sign In</Link>
                            <Link to="/register">
                                <motion.button 
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="bg-[var(--accent)] text-[var(--accent-ink)] px-5 py-2 rounded-full font-semibold shadow-lg hover:shadow-[var(--accent)]/20"
                                >
                                    Get Started
                                </motion.button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;