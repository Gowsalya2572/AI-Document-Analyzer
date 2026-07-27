import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { getDocuments } from '../services/documentService';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const { user } = useAuth();
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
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
        fetchDocs();
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <header className="mb-12">
                <h1 className="text-4xl font-bold mb-2">Welcome back, {user?.name.split(' ')[0]}!</h1>
                <p className="text-[var(--muted)]">Here is an overview of your document workspace.</p>
            </header>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
                <motion.div whileHover={{ y: -5 }} className="bg-[var(--surface)] p-6 rounded-2xl shadow-sm border border-[var(--line)]">
                    <h3 className="text-[var(--muted)] text-sm font-medium mb-1">Total Documents</h3>
                    <p className="text-3xl font-bold">{loading ? '-' : documents.length}</p>
                </motion.div>
                <motion.div whileHover={{ y: -5 }} className="bg-[var(--surface)] p-6 rounded-2xl shadow-sm border border-[var(--line)]">
                    <h3 className="text-[var(--muted)] text-sm font-medium mb-1">Recent Uploads</h3>
                    <p className="text-3xl font-bold">{loading ? '-' : documents.filter(d => new Date(d.createdAt) > new Date(Date.now() - 7*24*60*60*1000)).length}</p>
                </motion.div>
                <motion.div whileHover={{ y: -5 }} className="bg-[var(--surface)] p-6 rounded-2xl shadow-sm border border-[var(--line)] bg-gradient-to-br from-[var(--cream)] to-[var(--bg)]">
                    <h3 className="text-[var(--muted)] text-sm font-medium mb-1">Quick Action</h3>
                    <Link to="/documents" className="inline-block mt-2 text-[var(--accent-ink)] bg-[var(--accent)] px-4 py-2 rounded-lg font-medium shadow-sm hover:shadow-md transition-shadow">
                        Upload New File +
                    </Link>
                </motion.div>
            </div>

            <section>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Recent Documents</h2>
                    <Link to="/documents" className="text-sm font-medium hover:underline text-[var(--muted)] hover:text-[var(--ink)] transition-colors">
                        View All
                    </Link>
                </div>
                
                {loading ? (
                    <div className="animate-pulse flex space-x-4">
                        <div className="flex-1 space-y-4 py-1">
                            <div className="h-4 bg-[var(--line)] rounded w-3/4"></div>
                            <div className="space-y-2">
                                <div className="h-4 bg-[var(--line)] rounded"></div>
                                <div className="h-4 bg-[var(--line)] rounded w-5/6"></div>
                            </div>
                        </div>
                    </div>
                ) : documents.length === 0 ? (
                    <div className="text-center py-16 bg-[var(--surface)] border border-dashed border-[var(--line)] rounded-2xl">
                        <p className="text-[var(--muted)] mb-4">No documents found. Start by uploading one.</p>
                        <Link to="/documents" className="bg-[var(--ink)] text-[var(--surface)] px-6 py-3 rounded-xl font-medium inline-block">
                            Go to Documents
                        </Link>
                    </div>
                ) : (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {documents.slice(0, 4).map(doc => (
                            <Link to={`/document/${doc._id}`} key={doc._id}>
                                <motion.div whileHover={{ scale: 1.02 }} className="bg-[var(--surface)] p-5 rounded-2xl border border-[var(--line)] shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
                                    <div className="w-10 h-10 rounded-lg bg-[var(--cream)] flex items-center justify-center text-[var(--ink)] font-bold mb-4">
                                        {doc.mimeType.includes('pdf') ? 'PDF' : doc.mimeType.includes('word') ? 'DOC' : 'TXT'}
                                    </div>
                                    <h3 className="font-semibold text-lg mb-1 truncate">{doc.title}</h3>
                                    <p className="text-xs text-[var(--muted)] mt-auto">
                                        {new Date(doc.createdAt).toLocaleDateString()} • {(doc.size / 1024).toFixed(1)} KB
                                    </p>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Dashboard;
