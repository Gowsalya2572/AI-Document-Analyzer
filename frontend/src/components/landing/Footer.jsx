import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-[var(--surface)] pt-16 pb-8 px-6 border-t border-[var(--line)]">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
                <div className="md:w-1/3">
                    <Link to="/" className="text-[var(--ink)] font-bold text-xl flex items-center gap-2 mb-4">
                        <div className="bg-[var(--accent)] text-[var(--accent-ink)] p-1 rounded-lg">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                        </div>
                        <span>AI DocAnalyzer</span>
                    </Link>
                    <p className="text-[var(--muted)] text-sm leading-relaxed mb-6">
                        The intelligent document workspace designed for modern professionals, researchers, and students.
                    </p>
                    {/* Social links placeholder */}
                    <div className="flex gap-4">
                        <a href="#" className="w-8 h-8 rounded-full bg-[var(--bg)] border border-[var(--line)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] transition-colors">X</a>
                        <a href="#" className="w-8 h-8 rounded-full bg-[var(--bg)] border border-[var(--line)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] transition-colors">In</a>
                        <a href="#" className="w-8 h-8 rounded-full bg-[var(--bg)] border border-[var(--line)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] transition-colors">GH</a>
                    </div>
                </div>
                
                <div className="flex gap-16">
                    <div>
                        <h4 className="font-semibold text-[var(--ink)] mb-4">Product</h4>
                        <ul className="space-y-3 text-sm text-[var(--muted)]">
                            <li><a href="#features" className="hover:text-[var(--ink)] transition-colors">Features</a></li>
                            <li><a href="#how-it-works" className="hover:text-[var(--ink)] transition-colors">How it works</a></li>
                            <li><a href="#ai-capabilities" className="hover:text-[var(--ink)] transition-colors">AI Capabilities</a></li>
                            <li><Link to="/register" className="hover:text-[var(--ink)] transition-colors">Pricing</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-[var(--ink)] mb-4">Resources</h4>
                        <ul className="space-y-3 text-sm text-[var(--muted)]">
                            <li><a href="#faq" className="hover:text-[var(--ink)] transition-colors">FAQ</a></li>
                            <li><a href="#" className="hover:text-[var(--ink)] transition-colors">Documentation</a></li>
                            <li><a href="#" className="hover:text-[var(--ink)] transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-[var(--ink)] transition-colors">Contact</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            
            <div className="max-w-7xl mx-auto pt-8 border-t border-[var(--line)] flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[var(--muted)]">
                <p>&copy; {new Date().getFullYear()} AI DocAnalyzer. All rights reserved.</p>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-[var(--ink)] transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-[var(--ink)] transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
