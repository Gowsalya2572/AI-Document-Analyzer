import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative px-6 py-24 md:py-10 overflow-hidden flex flex-col lg:flex-row items-center max-w-7xl mx-auto gap-12">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[var(--cream)] via-[var(--bg)] to-[var(--bg)] -z-10 opacity-50"></div>
            
            {/* Left Content */}
            <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="flex-1 text-left"
            >
                <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-[var(--surface)] border border-[var(--line)] text-sm font-medium text-[var(--ink)] mb-6 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse"></span>
                    Powered by Google Gemini AI
                </span>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[var(--ink)] mb-6 leading-[1.1]">
                    Transform Static Documents into <br className="hidden md:block"/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--accent-ink)]">Intelligent Conversations</span>
                </h1>
                <p className="text-xl text-[var(--muted)] mb-10 max-w-2xl leading-relaxed">
                    Instantly extract insights from PDFs, DOCX, and TXT files. Let our advanced AI generate executive summaries, interactive quizzes, and answer questions directly from your files.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                    <Link to="/register">
                        <motion.button 
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="w-full sm:w-auto bg-[var(--accent)] text-[var(--surface)] px-8 py-4 rounded-full font-semibold text-lg shadow-xl flex items-center justify-center gap-2"
                        >
                            Start Analyzing Free
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                        </motion.button>
                    </Link>
                    <a href="#how-it-works">
                        <motion.button 
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="w-full sm:w-auto bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] px-8 py-4 rounded-full font-semibold text-lg shadow-sm flex items-center justify-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path></svg>
                            Watch Demo
                        </motion.button>
                    </a>
                </div>
            </motion.div>

            {/* Right Preview Graphic */}
            <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="flex-1 w-full relative"
            >
                <div className="relative w-full max-w-lg mx-auto aspect-square">
                    {/* Background blob */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[var(--accent)]/20 rounded-full blur-3xl -z-10"></div>
                    
                    {/* Main Glass Card */}
                    <div className="absolute inset-4 bg-[var(--surface)]/80 backdrop-blur-xl rounded-3xl border border-[var(--line)] shadow-2xl p-6 flex flex-col">
                        <div className="flex items-center gap-3 border-b border-[var(--line)] pb-4 mb-4">
                            <div className="w-10 h-10 bg-[var(--cream)] rounded-xl flex items-center justify-center font-bold text-[var(--ink)]">PDF</div>
                            <div>
                                <div className="h-4 w-32 bg-[var(--line)] rounded animate-pulse"></div>
                                <div className="h-3 w-20 bg-[var(--line)] rounded mt-2 animate-pulse delay-75"></div>
                            </div>
                        </div>
                        
                        <div className="space-y-4 flex-1 overflow-hidden">
                            <div className="bg-[var(--bg)] p-4 rounded-xl rounded-tl-none self-start w-5/6 border border-[var(--line)]">
                                <div className="h-3 w-full bg-[var(--line)] rounded animate-pulse"></div>
                                <div className="h-3 w-4/5 bg-[var(--line)] rounded mt-2 animate-pulse"></div>
                                <div className="h-3 w-2/3 bg-[var(--line)] rounded mt-2 animate-pulse"></div>
                            </div>
                            
                            <div className="bg-[var(--accent)] p-4 rounded-xl rounded-tr-none self-end w-5/6 ml-auto shadow-md">
                                 <div className="h-3 w-full bg-[var(--accent-ink)]/20 rounded"></div>
                                 <div className="h-3 w-3/4 bg-[var(--accent-ink)]/20 rounded mt-2"></div>
                            </div>
                        </div>

                        {/* Floating elements */}
                        <motion.div 
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute -right-6 top-1/4 bg-[var(--surface)] p-3 rounded-2xl shadow-xl border border-[var(--line)] flex items-center gap-3"
                        >
                            <span className="text-xl">✨</span>
                            <span className="text-sm font-semibold text-[var(--ink)]">Summarized!</span>
                        </motion.div>
                        
                        <motion.div 
                            animate={{ y: [0, 10, 0] }}
                            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 1 }}
                            className="absolute -left-6 bottom-1/4 bg-[var(--surface)] p-3 rounded-2xl shadow-xl border border-[var(--line)] flex items-center gap-3"
                        >
                            <span className="text-xl">📊</span>
                            <span className="text-sm font-semibold text-[var(--ink)]">Data Extracted</span>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
