import { motion } from 'framer-motion';

const Features = () => {
    const features = [
        {
            icon: "⚡",
            title: "Smart Extraction",
            desc: "Instantly parse text from large PDFs, Word documents, and flat text files with high precision."
        },
        {
            icon: "📑",
            title: "Executive Summaries",
            desc: "Reduce 100-page reports into concise, actionable summaries in seconds using Gemini 3.6 Flash."
        },
        {
            icon: "💬",
            title: "Contextual Q&A",
            desc: "Chat directly with your documents. Ask complex questions and get accurate, context-aware answers."
        },
        {
            icon: "🔒",
            title: "Secure Cloud Storage",
            desc: "Your files are securely processed and stored. Manage your workspace with peace of mind."
        }
    ];

    return (
        <section id="features" className="py-24 px-6 bg-[var(--bg)] border-t border-[var(--line)]">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[var(--accent)]">Built for speed and comprehension</h2>
                    <p className="text-[var(--muted)] mt-4 text-lg max-w-2xl mx-auto">
                        We leverage state-of-the-art AI to fundamentally change how you interact with dense information.
                    </p>
                </div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, i) => (
                        <motion.div 
                            key={i}
                            whileHover={{ y: -8 }}
                            className="bg-[var(--surface)] p-8 rounded-3xl border border-[var(--line)] shadow-sm hover:shadow-xl transition-all"
                        >
                            <div className="w-14 h-14 bg-[var(--cream)] rounded-2xl flex items-center justify-center text-3xl mb-6 border border-[var(--line)]">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-[var(--ink)] mb-3">{feature.title}</h3>
                            <p className="text-[var(--muted)] leading-relaxed">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
