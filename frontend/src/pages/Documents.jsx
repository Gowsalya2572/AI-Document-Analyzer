import { useState, useEffect } from 'react';
import { getDocuments } from '../services/documentService';
import { Link } from 'react-router-dom';
import UploadBox from '../components/document/UploadBox';
import { motion } from 'framer-motion';

const Documents = () => {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchDocs();
    }, []);

    const fetchDocs = async () => {
        try {
            const docs = await getDocuments();
            setDocuments(docs);
        } catch (error) {
            console.error("Failed to fetch documents", error);
        } finally {
            setLoading(false);
        }
    };

    const handleUploadSuccess = (newDoc) => {
        setDocuments([newDoc, ...documents]);
    };

    const filteredDocs = documents.filter(doc => doc.title.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            
            <div className="mb-16">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold mb-2">Upload a Document</h1>
                    <p className="text-[var(--muted)]">Add a new file to your workspace to start analyzing.</p>
                </div>
                <UploadBox onUploadSuccess={handleUploadSuccess} />
            </div>

            <div className="border-t border-[var(--line)] pt-12">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <h2 className="text-2xl font-bold">Your Workspace</h2>
                    <div className="relative w-full md:w-72">
                        <input 
                            type="text" 
                            placeholder="Search documents..." 
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-[var(--surface)] border border-[var(--line)] rounded-xl px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-color-accent text-[var(--ink)]"
                        />
                        <svg className="w-5 h-5 absolute left-3 top-2.5 text-[var(--muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-12 text-[var(--muted)] animate-pulse">Loading documents...</div>
                ) : filteredDocs.length === 0 ? (
                    <div className="text-center py-16 bg-[var(--surface)] border border-dashed border-[var(--line)] rounded-2xl text-[var(--muted)]">
                        No documents found matching "{search}".
                    </div>
                ) : (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filteredDocs.map(doc => (
                            <Link to={`/document/${doc._id}`} key={doc._id}>
                                <motion.div whileHover={{ scale: 1.02 }} className="bg-[var(--surface)] p-5 rounded-2xl border border-[var(--line)] shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
                                    <div className="w-10 h-10 rounded-lg bg-[var(--cream)] flex items-center justify-center text-[var(--ink)] font-bold mb-4">
                                        {doc.mimeType.includes('pdf') ? 'PDF' : doc.mimeType.includes('word') ? 'DOC' : 'TXT'}
                                    </div>
                                    <h3 className="font-semibold text-lg mb-1 truncate" title={doc.title}>{doc.title}</h3>
                                    <p className="text-xs text-[var(--muted)] mt-auto">
                                        {new Date(doc.createdAt).toLocaleDateString()}
                                    </p>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Documents;
