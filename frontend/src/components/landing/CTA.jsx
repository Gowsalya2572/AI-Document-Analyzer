import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CTA = () => {
    return (
        <section className="py-24 px-6 bg-[var(--ink)] text-[var(--surface)] relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--accent)]/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--muted)]/20 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3"></div>

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Ready to work smarter?</h2>
                <p className="text-xl text-[var(--surface)]/80 mb-10 max-w-2xl mx-auto">
                    Join thousands of professionals and students who are already saving hours every week with AI Document Analyzer.
                </p>
                
                <Link to="/register">
                    <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-[var(--accent)] text-[var(--accent-ink)] px-10 py-5 rounded-full font-bold text-xl shadow-2xl hover:shadow-[var(--accent)]/30 transition-shadow"
                    >
                        Create your free account
                    </motion.button>
                </Link>
                <p className="mt-6 text-sm text-[var(--surface)]/60">No credit card required. Start analyzing in seconds.</p>
            </div>
        </section>
    );
};

export default CTA;
