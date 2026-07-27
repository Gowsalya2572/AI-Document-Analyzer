import { motion, AnimatePresence } from 'framer-motion';

const TAB_ICONS = {
    summary: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
    ),
    chat: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
    ),
    keywords: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
    ),
    quiz: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
    ),
    flashcards: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
    ),
    analysis: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
    ),
};

// Reusable loading skeleton for text-based tabs
export const TabSkeleton = ({ title }) => (
    <div className="animate-pulse">
        <div className="h-7 w-52 bg-[var(--line)] rounded-lg mb-6"></div>
        <div className="space-y-3">
            <div className="h-4 bg-[var(--line)] rounded w-full"></div>
            <div className="h-4 bg-[var(--line)] rounded w-11/12"></div>
            <div className="h-4 bg-[var(--line)] rounded w-4/5"></div>
            <div className="h-4 bg-[var(--line)] rounded w-full mt-6"></div>
            <div className="h-4 bg-[var(--line)] rounded w-3/4"></div>
            <div className="h-4 bg-[var(--line)] rounded w-full"></div>
            <div className="h-4 bg-[var(--line)] rounded w-5/6"></div>
        </div>
    </div>
);

// Error state with retry button
export const TabError = ({ message, onRetry }) => (
    <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center h-full text-center"
    >
        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
        </div>
        <h3 className="font-bold text-lg text-[var(--ink)] mb-2">Generation Failed</h3>
        <p className="text-[var(--muted)] text-sm mb-6 max-w-xs">
            {message || 'The AI could not process this request. Please try again.'}
        </p>
        <button
            onClick={onRetry}
            className="flex items-center gap-2 bg-[var(--ink)] text-[var(--surface)] px-6 py-3 rounded-xl font-medium hover:bg-[var(--ink)]/90 transition-colors"
        >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Retry
        </button>
    </motion.div>
);

// Sidebar tab button
export const TabButton = ({ tab, isActive, onClick }) => (
    <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={onClick}
        className={`text-left px-4 py-3 rounded-xl font-medium transition-all flex items-center gap-3 ${
            isActive
                ? 'bg-[var(--ink)] text-[var(--surface)] shadow-md'
                : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] hover:border-[var(--muted)]'
        }`}
    >
        <span className={isActive ? 'text-[var(--accent)]' : 'text-[var(--muted)]'}>
            {TAB_ICONS[tab.id]}
        </span>
        {tab.label}
    </motion.button>
);

export default TAB_ICONS;
