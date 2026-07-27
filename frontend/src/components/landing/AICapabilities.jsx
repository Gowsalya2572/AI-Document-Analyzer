import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AICapabilities = () => {
    const [activeTab, setActiveTab] = useState(0);
    
    const capabilities = [
        {
            title: "Executive Summaries",
            tag: "Summarize",
            content: "Transform dense, 50-page reports into 2-paragraph executive summaries. Quickly grasp the core thesis, methodology, and conclusions without reading the entire document.",
            color: "bg-blue-100 text-blue-800"
        },
        {
            title: "Keyword Extraction",
            tag: "Keywords",
            content: "Automatically identify and extract the most relevant entities, jargon, and themes. Perfect for tagging, categorizing, and rapid scanning of research papers.",
            color: "bg-purple-100 text-purple-800"
        },
        {
            title: "Automated Quizzes",
            tag: "Test Prep",
            content: "Upload your study materials and let the AI generate a customized multiple-choice quiz to test your comprehension and retention.",
            color: "bg-green-100 text-green-800"
        },
        {
            title: "Interview Questions",
            tag: "HR & Hiring",
            content: "Upload a candidate's resume or a project brief, and the AI will generate targeted, thoughtful interview questions and analyze the document's underlying sentiment.",
            color: "bg-orange-100 text-orange-800"
        }
    ];

    return (
        <section id="ai-capabilities" className="py-24 px-6 bg-[var(--bg)]">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
                <div className="lg:w-1/2">
                    <h2 className="text-3xl md:text-4xl font-bold text-[var(--accent)] mb-6">Advanced AI Capabilities</h2>
                    <p className="text-[var(--muted)] text-lg mb-8">
                        We go beyond simple text extraction. Our platform uses advanced LLMs to semantically understand your documents and generate actionable outputs.
                    </p>
                    
                    <div className="flex flex-col gap-3">
                        {capabilities.map((cap, i) => (
                            <button 
                                key={i}
                                onClick={() => setActiveTab(i)}
                                className={`text-left px-6 py-4 rounded-2xl transition-all border ${
                                    activeTab === i 
                                    ? 'bg-[var(--surface)] border-[var(--ink)] shadow-md' 
                                    : 'bg-transparent border-transparent hover:bg-[var(--surface)]/50'
                                }`}
                            >
                                <h3 className={`text-lg font-bold ${activeTab === i ? 'text-[var(--ink)]' : 'text-[var(--muted)]'}`}>
                                    {cap.title}
                                </h3>
                            </button>
                        ))}
                    </div>
                </div>
                
                <div className="lg:w-1/2 w-full">
                    <div className="bg-[var(--surface)] border border-[var(--line)] rounded-3xl p-8 md:p-12 shadow-2xl h-[400px] flex flex-col justify-center relative overflow-hidden">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold mb-6 ${capabilities[activeTab].color}`}>
                                    {capabilities[activeTab].tag}
                                </span>
                                <h3 className="text-3xl font-bold text-[var(--ink)] mb-4">{capabilities[activeTab].title}</h3>
                                <p className="text-xl text-[var(--muted)] leading-relaxed">
                                    {capabilities[activeTab].content}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                        
                        {/* Decorative background element */}
                        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[var(--accent)]/10 rounded-full blur-3xl -z-10"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AICapabilities;
