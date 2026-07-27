const HowItWorks = () => {
    const steps = [
        {
            num: "01",
            title: "Upload Document",
            desc: "Drag & drop your PDF, DOCX, or TXT file into our secure workspace. We support files up to 10MB."
        },
        {
            num: "02",
            title: "AI Processing",
            desc: "Our system instantly extracts the text and uses Google Gemini to vectorize and analyze the context."
        },
        {
            num: "03",
            title: "Interact & Insights",
            desc: "Generate quizzes, flashcards, summaries, and chat directly with your file to get precise answers."
        }
    ];

    return (
        <section id="how-it-works" className="py-24 px-6 bg-[var(--surface)]">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-[var(--accent)] mb-4">How it works</h2>
                <p className="text-[var(--muted)] text-lg mb-16">Three simple steps to unlock your document's potential.</p>
                
                <div className="grid md:grid-cols-3 gap-12 relative">
                    {/* Connecting line for desktop */}
                    <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-[var(--line)] -z-10"></div>
                    
                    {steps.map((step, i) => (
                        <div key={i} className="flex flex-col items-center">
                            <div className="w-24 h-24 rounded-full bg-[var(--bg)] border-4 border-[var(--surface)] shadow-lg flex items-center justify-center mb-6 relative">
                                <span className="text-2xl font-bold text-[var(--accent-ink)] bg-[var(--accent)] w-full h-full rounded-full flex items-center justify-center opacity-90">{step.num}</span>
                            </div>
                            <h3 className="text-2xl font-bold text-[var(--ink)] mb-3">{step.title}</h3>
                            <p className="text-[var(--muted)] max-w-sm">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
