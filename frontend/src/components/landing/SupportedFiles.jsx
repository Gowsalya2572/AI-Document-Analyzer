const SupportedFiles = () => {
    const files = [
        { ext: "PDF", desc: "Native & Scanned", color: "bg-red-50 text-red-600 border-red-200" },
        { ext: "DOCX", desc: "Microsoft Word", color: "bg-blue-50 text-blue-600 border-blue-200" },
        { ext: "TXT", desc: "Plain Text", color: "bg-gray-50 text-gray-600 border-gray-200" }
    ];

    return (
        <section className="py-16 px-6 bg-[var(--surface)] border-t border-b border-[var(--line)] overflow-hidden">
            <div className="max-w-7xl mx-auto text-center">
                <p className="text-sm font-bold tracking-widest text-[var(--muted)] uppercase mb-8">Supported File Formats</p>
                <div className="flex flex-wrap justify-center gap-6 md:gap-12">
                    {files.map((file, i) => (
                        <div key={i} className={`flex items-center gap-4 px-6 py-3 rounded-2xl border ${file.color}`}>
                            <div className="text-2xl font-black">{file.ext}</div>
                            <div className="h-8 w-px bg-current opacity-20"></div>
                            <div className="text-sm font-medium opacity-80">{file.desc}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SupportedFiles;
