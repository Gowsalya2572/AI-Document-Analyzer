import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getDocument, deleteDocument } from '../services/documentService';
import {
    generateSummary,
    generateKeywords,
    generateQuiz,
    generateFlashcards,
    generateQuestions,
    sendChatMessage,
    getChatHistory,
} from '../services/aiService';
import { motion, AnimatePresence } from 'framer-motion';
import { TabSkeleton, TabError, TabButton } from '../components/document/DocumentTabs';

// ─── Tab Configuration ────────────────────────────────────────────────────────
const TAB_CONFIG = [
    { id: 'summary',    label: '📄 Summary',    stateKey: 'summary',   apiFn: generateSummary },
    { id: 'chat',       label: '💬 Q&A Chat',   stateKey: null,        apiFn: null },
    { id: 'keywords',   label: '🏷️ Keywords',   stateKey: 'keywords',  apiFn: generateKeywords },
    { id: 'quiz',       label: '🧠 Quiz',        stateKey: 'quiz',      apiFn: generateQuiz },
    { id: 'flashcards', label: '📌 Flashcards', stateKey: 'flashcards', apiFn: generateFlashcards },
    { id: 'analysis',   label: '📊 Analysis',   stateKey: 'questions', apiFn: generateQuestions },
];

// ─── Per-tab state factory ────────────────────────────────────────────────────
const makeTabState = () => ({ data: null, loading: false, error: null });
const INITIAL_AI_STATE = {
    summary:    makeTabState(),
    keywords:   makeTabState(),
    quiz:       makeTabState(),
    flashcards: makeTabState(),
    questions:  makeTabState(),
};

// ─── Content Renderers ────────────────────────────────────────────────────────
const SummaryContent = ({ text }) => (
    <div>
        <h2 className="text-xl font-bold text-[var(--ink)] mb-4">Executive Summary</h2>
        <p className="text-[var(--muted)] leading-relaxed whitespace-pre-wrap">{text}</p>
    </div>
);

const KeywordsContent = ({ keywords }) => (
    <div>
        <h2 className="text-xl font-bold text-[var(--ink)] mb-6">Extracted Keywords</h2>
        <div className="flex flex-wrap gap-3">
            {keywords.map((kw, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.04 }}
                    className="bg-[var(--accent)]/20 text-[var(--accent-ink)] border border-[var(--accent)]/50 px-4 py-2 rounded-full text-sm font-semibold"
                >
                    {kw}
                </motion.span>
            ))}
        </div>
    </div>
);

const PreformattedContent = ({ title, text }) => (
    <div>
        <h2 className="text-xl font-bold text-[var(--ink)] mb-4">{title}</h2>
        <div className="bg-[var(--cream)] rounded-2xl p-6 border border-[var(--line)]">
            <pre className="text-[var(--ink)] text-sm leading-relaxed whitespace-pre-wrap font-sans">{text}</pre>
        </div>
    </div>
);

// ─── Chat sub-component ───────────────────────────────────────────────────────
const ChatPanel = ({ documentId }) => {
    const [history, setHistory] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const h = await getChatHistory(documentId);
                setHistory(h);
            } catch {
                // silent — empty history is fine
            } finally {
                setFetching(false);
            }
        };
        fetchHistory();
    }, [documentId]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history, loading]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;
        const message = input.trim();
        setInput('');
        setHistory(prev => [...prev, { role: 'user', parts: [{ text: message }] }]);
        setLoading(true);
        try {
            const res = await sendChatMessage(documentId, message);
            setHistory(res.history);
        } catch {
            setHistory(prev => [
                ...prev,
                { role: 'model', parts: [{ text: '⚠️ Something went wrong. Please try again.' }] },
            ]);
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="h-full flex items-center justify-center">
                <div className="flex flex-col items-center gap-3 text-[var(--muted)]">
                    <div className="w-8 h-8 border-4 border-[var(--line)] border-t-[var(--accent)] rounded-full animate-spin"></div>
                    <span className="text-sm">Loading chat history…</span>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-4 pb-4 pr-2">
                {history.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-[var(--muted)]">
                        <svg className="w-14 h-14 mb-4 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <p className="font-medium">Ask anything about this document</p>
                        <p className="text-sm mt-1 opacity-70">The AI will answer based on the document's content.</p>
                    </div>
                ) : (
                    <AnimatePresence initial={false}>
                        {history.map((msg, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`max-w-[80%] rounded-2xl px-5 py-3 text-sm leading-relaxed ${
                                    msg.role === 'user'
                                        ? 'bg-[var(--ink)] text-[var(--surface)] rounded-br-none'
                                        : 'bg-[var(--cream)] text-[var(--ink)] rounded-bl-none border border-[var(--line)]'
                                }`}>
                                    {msg.parts[0].text}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                )}

                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-[var(--cream)] border border-[var(--line)] rounded-2xl rounded-bl-none px-5 py-4 flex gap-1.5 items-center">
                            <span className="w-2 h-2 rounded-full bg-[var(--muted)] animate-bounce [animation-delay:0ms]"></span>
                            <span className="w-2 h-2 rounded-full bg-[var(--muted)] animate-bounce [animation-delay:150ms]"></span>
                            <span className="w-2 h-2 rounded-full bg-[var(--muted)] animate-bounce [animation-delay:300ms]"></span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="relative mt-4 shrink-0">
                <input
                    type="text"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder="Ask a question about this document…"
                    disabled={loading}
                    className="w-full bg-[var(--bg)] border border-[var(--line)] rounded-full px-6 py-4 pr-16 text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--muted)] focus:ring-2 focus:ring-[var(--muted)]/20 transition-all disabled:opacity-60"
                />
                <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="absolute right-2 top-2 bottom-2 w-10 h-10 my-auto bg-[var(--ink)] text-[var(--surface)] rounded-full flex items-center justify-center disabled:opacity-40 hover:bg-[var(--ink)]/90 transition-colors"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                </button>
            </form>
        </div>
    );
};

// ─── Main DocumentDetail Page ─────────────────────────────────────────────────
const DocumentDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [doc, setDoc] = useState(null);
    const [docLoading, setDocLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('summary');
    const [aiState, setAiState] = useState(INITIAL_AI_STATE);

    // Fetch document metadata on mount
    useEffect(() => {
        const fetch = async () => {
            try {
                const d = await getDocument(id);
                setDoc(d);
            } catch {
                navigate('/documents');
            } finally {
                setDocLoading(false);
            }
        };
        fetch();
    }, [id]);

    // Auto-trigger AI generation when a tab becomes active
    const triggerTabAction = useCallback(async (tabCfg) => {
        const { stateKey, apiFn } = tabCfg;
        if (!stateKey || !apiFn) return;           // chat tab — no AI fetch needed
        if (aiState[stateKey].data) return;         // already generated — show cache
        if (aiState[stateKey].loading) return;      // already in-flight

        // Set loading for this specific tab
        setAiState(prev => ({
            ...prev,
            [stateKey]: { data: null, loading: true, error: null },
        }));

        try {
            const result = await apiFn(id);
            setAiState(prev => ({
                ...prev,
                [stateKey]: { data: result, loading: false, error: null },
            }));
        } catch (err) {
            setAiState(prev => ({
                ...prev,
                [stateKey]: {
                    data: null,
                    loading: false,
                    error: err?.response?.data?.message || err.message || 'Generation failed.',
                },
            }));
        }
    }, [id, aiState]);

    // Trigger when tab changes (after doc is ready)
    useEffect(() => {
        if (!doc) return;
        const tabCfg = TAB_CONFIG.find(t => t.id === activeTab);
        if (tabCfg) triggerTabAction(tabCfg);
    }, [activeTab, doc]);

    // Retry handler — clears error and re-fires
    const handleRetry = (stateKey) => {
        setAiState(prev => ({
            ...prev,
            [stateKey]: makeTabState(),
        }));
        const tabCfg = TAB_CONFIG.find(t => t.stateKey === stateKey);
        if (tabCfg) {
            // Defer so state flush happens first
            setTimeout(() => triggerTabAction(tabCfg), 50);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this document?')) return;
        try {
            await deleteDocument(id);
            navigate('/documents');
        } catch {
            // could show toast here
        }
    };

    // ── Render ──────────────────────────────────────────────────────────────
    if (docLoading) {
        return (
            <div className="flex h-[calc(100vh-80px)] items-center justify-center">
                <div className="flex flex-col items-center gap-4 text-[var(--muted)]">
                    <div className="w-12 h-12 border-4 border-[var(--line)] border-t-[var(--ink)] rounded-full animate-spin"></div>
                    <p className="font-medium">Loading document…</p>
                </div>
            </div>
        );
    }
    if (!doc) return null;

    // Render the right-panel content for the active tab
    const renderTabContent = () => {
        const tabCfg = TAB_CONFIG.find(t => t.id === activeTab);

        // Chat is self-contained
        if (activeTab === 'chat') return <ChatPanel documentId={id} />;

        const { stateKey } = tabCfg;
        const { data, loading, error } = aiState[stateKey];

        if (loading) return <TabSkeleton />;
        if (error)   return <TabError message={error} onRetry={() => handleRetry(stateKey)} />;

        if (!data) return (
            <div className="flex flex-col items-center justify-center h-full text-[var(--muted)]">
                <p className="text-sm italic">No content available. Try again.</p>
            </div>
        );

        switch (activeTab) {
            case 'summary':
                return <SummaryContent text={data} />;
            case 'keywords':
                return <KeywordsContent keywords={Array.isArray(data) ? data : data.split(',').map(k => k.trim())} />;
            case 'quiz':
                return <PreformattedContent title="📝 Knowledge Quiz" text={data} />;
            case 'flashcards':
                return <PreformattedContent title="📌 Study Flashcards" text={data} />;
            case 'analysis':
                return <PreformattedContent title="📊 Sentiment & Discussion Questions" text={data} />;
            default:
                return null;
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col" style={{ height: 'calc(100vh - 72px)' }}>
            {/* ── Header ── */}
            <header className="flex justify-between items-start mb-6 shrink-0">
                <div className="min-w-0 flex-1 mr-4">
                    <Link
                        to="/documents"
                        className="text-sm text-[var(--muted)] hover:text-[var(--ink)] mb-2 inline-flex items-center gap-1 transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Documents
                    </Link>
                    <h1 className="text-2xl font-bold text-[var(--ink)] truncate">{doc.title}</h1>
                    <p className="text-sm text-[var(--muted)] mt-1">
                        Uploaded {new Date(doc.createdAt).toLocaleDateString()} &bull; {(doc.size / 1024).toFixed(1)} KB &bull; {doc.mimeType.split('/').pop().toUpperCase()}
                    </p>
                </div>
                <button
                    onClick={handleDelete}
                    className="shrink-0 text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-xl text-sm font-medium transition-all"
                >
                    Delete
                </button>
            </header>

            {/* ── Two-column layout ── */}
            <div className="flex gap-5 flex-1 overflow-hidden">
                {/* Left sidebar — tab buttons */}
                <aside className="w-52 shrink-0 flex flex-col gap-2 overflow-y-auto">
                    {TAB_CONFIG.map(tab => (
                        <TabButton
                            key={tab.id}
                            tab={tab}
                            isActive={activeTab === tab.id}
                            onClick={() => setActiveTab(tab.id)}
                        />
                    ))}
                </aside>

                {/* Right panel — animated content */}
                <main className="flex-1 bg-[var(--surface)] border border-[var(--line)] rounded-2xl overflow-hidden flex flex-col">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.2 }}
                            className="flex-1 overflow-y-auto p-8 flex flex-col"
                            style={{ minHeight: 0 }}
                        >
                            {renderTabContent()}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
};

export default DocumentDetail;
