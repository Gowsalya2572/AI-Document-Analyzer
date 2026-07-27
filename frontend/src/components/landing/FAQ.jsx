import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            q: "Is my data secure?",
            a: "Yes. Your documents are processed securely. Extracted text is stored in our encrypted database, and the original files are deleted from our servers immediately after parsing to ensure maximum privacy."
        },
        {
            q: "What is the file size limit?",
            a: "Currently, we support PDF, DOCX, and TXT files up to 10MB per upload. This ensures rapid processing and optimal performance with the Gemini AI API."
        },
        {
            q: "How accurate is the AI?",
            a: "We utilize Google's Gemini 3.6 Flash model, which is highly accurate for text summarization, Q&A, and semantic analysis. However, as with all AI, we recommend reviewing critical outputs."
        },
        {
            q: "Can I delete my documents later?",
            a: "Absolutely. You have full control over your workspace. You can delete any document and its associated chat history at any time from your dashboard."
        }
    ];

    return (
        <section id="faq" className="py-24 px-6 bg-[var(--surface)]">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-[var(--accent)]">Frequently Asked Questions</h2>
                </div>
                
                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <div key={i} className="border border-[var(--line)] rounded-2xl overflow-hidden bg-[var(--bg)]">
                            <button 
                                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                            >
                                <span className="font-semibold text-lg text-[var(--ink)]">{faq.q}</span>
                                <motion.span 
                                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                                    className="text-[var(--muted)]"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </motion.span>
                            </button>
                            
                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div 
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 pb-5 text-[var(--muted)] leading-relaxed border-t border-[var(--line)] pt-4 mt-2 mx-6">
                                            {faq.a}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
