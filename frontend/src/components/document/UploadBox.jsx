import { useState, useRef } from 'react';
import { uploadDocument } from '../../services/documentService';
import { motion, AnimatePresence } from 'framer-motion';

const UploadBox = ({ onUploadSuccess }) => {
    const [dragActive, setDragActive] = useState(false);
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');
    const inputRef = useRef(null);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const validateFile = (file) => {
        const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
        if (!validTypes.includes(file.type)) {
            setError('Please upload a PDF, DOCX, or TXT file.');
            return false;
        }
        if (file.size > 10 * 1024 * 1024) {
            setError('File size must be less than 10MB.');
            return false;
        }
        return true;
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        setError('');
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const selected = e.dataTransfer.files[0];
            if (validateFile(selected)) setFile(selected);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        setError('');
        if (e.target.files && e.target.files[0]) {
            const selected = e.target.files[0];
            if (validateFile(selected)) setFile(selected);
        }
    };

    const handleUpload = async () => {
        if (!file) return;
        setUploading(true);
        setError('');
        try {
            const newDoc = await uploadDocument(file);
            setFile(null);
            if (onUploadSuccess) onUploadSuccess(newDoc);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to upload document');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            <form onDragEnter={handleDrag} onSubmit={(e) => e.preventDefault()}>
                <input ref={inputRef} type="file" className="hidden" onChange={handleChange} accept=".pdf,.docx,.txt" />
                
                <div 
                    className={`relative border-2 border-dashed rounded-3xl p-12 text-center transition-all ${
                        dragActive ? 'border-color-accent bg-[var(--accent)]/5' : 'border-[var(--line)] bg-[var(--surface)]'
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                >
                    <div className="w-16 h-16 mx-auto bg-[var(--cream)] text-[var(--ink)] rounded-full flex items-center justify-center mb-6">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                    </div>
                    
                    {!file ? (
                        <>
                            <h3 className="text-xl font-semibold mb-2">Drag & drop your document here</h3>
                            <p className="text-[var(--muted)] mb-6">Support for PDF, DOCX, TXT up to 10MB</p>
                            <button 
                                onClick={() => inputRef.current.click()}
                                className="bg-[var(--ink)] text-[var(--surface)] px-6 py-2 rounded-xl font-medium hover:bg-[var(--ink)]/90 transition-colors"
                            >
                                Browse Files
                            </button>
                        </>
                    ) : (
                        <div className="flex flex-col items-center">
                            <div className="bg-[var(--cream)] px-6 py-4 rounded-xl flex items-center gap-4 mb-6">
                                <svg className="w-8 h-8 text-[var(--ink)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                <div className="text-left">
                                    <p className="font-semibold truncate max-w-[200px]">{file.name}</p>
                                    <p className="text-sm text-[var(--muted)]">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                </div>
                                <button onClick={() => setFile(null)} className="text-[var(--muted)] hover:text-red-500 ml-4 p-1">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                                </button>
                            </div>
                            
                            <motion.button 
                                whileTap={{ scale: 0.95 }}
                                onClick={handleUpload}
                                disabled={uploading}
                                className="bg-[var(--accent)] text-[var(--accent-ink)] px-8 py-3 rounded-full font-bold shadow-md hover:shadow-lg transition-all disabled:opacity-70 flex items-center gap-2"
                            >
                                {uploading ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-[var(--accent-ink)]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                        Analyzing...
                                    </>
                                ) : (
                                    'Upload & Analyze'
                                )}
                            </motion.button>
                        </div>
                    )}
                </div>
            </form>
            
            <AnimatePresence>
                {error && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="mt-4 p-4 bg-red-100 text-red-700 rounded-xl text-center font-medium"
                    >
                        {error}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default UploadBox;
