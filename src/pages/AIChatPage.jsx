import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    HiOutlinePaperAirplane,
    HiOutlineSparkles,
    HiOutlineAcademicCap,
    HiOutlineLightBulb,
    HiOutlineBookOpen,
    HiOutlineArrowPath,
    HiOutlineBeaker,
    HiOutlineCalculator,
    HiOutlineChatBubbleLeftRight,
    HiOutlineClipboardDocument,
} from 'react-icons/hi2';

/* ============================================================
   AI Chatbot Knowledge Base — simulated responses
   ============================================================ */
const knowledgeBase = {
    // Physics
    'গতি': 'গতির তিনটি সমীকরণ হলো:\n\n▸ v = u + at\n▸ s = ut + ½at²\n▸ v² = u² + 2as\n\nএখানে, u = আদিবেগ, v = শেষবেগ, a = ত্বরণ, t = সময়, s = সরণ।\n\n💡 মনে রাখার কৌশল: "ভুটাস" — v = u + at + s',
    'বল': 'নিউটনের দ্বিতীয় সূত্র অনুযায়ী:\n\n▸ F = ma\n\nএখানে, F = বল (নিউটন), m = ভর (কেজি), a = ত্বরণ (m/s²)।\n\n📐 ওজন = mg (যেখানে g = 9.8 m/s²)',
    'কাজ': "কাজের সংজ্ঞা:\n\n▸ W = Fs cosθ\n\nএখানে, W = কাজ (জুল), F = বল, s = সরণ, θ = বল ও সরণের মধ্যবর্তী কোণ।\n\nযদি θ = 0° হয়, তাহলে W = Fs (সর্বোচ্চ কাজ)\nযদি θ = 90° হয়, তাহলে W = 0 (কোনো কাজ হয় না)",
    'ক্ষমতা': 'ক্ষমতার সূত্র:\n\n▸ P = W/t\n\nএখানে, P = ক্ষমতা (ওয়াট), W = কাজ (জুল), t = সময় (সেকেন্ড)।\n\n1 অশ্বক্ষমতা (HP) = 746 ওয়াট',

    // Chemistry
    'পিএইচ': 'pH এর সূত্র:\n\n▸ pH = -log[H⁺]\n\npH < 7 → অম্লীয় দ্রবণ\npH = 7 → নিরপেক্ষ\npH > 7 → ক্ষারীয় দ্রবণ\n\n🧪 পানির pH = 7 (নিরপেক্ষ)',
    'আয়নিক বন্ধন': 'আয়নিক বন্ধন:\n\nধাতু + অধাতু → আয়নিক যৌগ\n\n▸ ধাতু ইলেকট্রন ত্যাগ করে ক্যাটায়ন হয়\n▸ অধাতু ইলেকট্রন গ্রহণ করে অ্যানায়ন হয়\n\nউদাহরণ: NaCl → Na⁺ + Cl⁻\n\n💡 আয়নিক যৌগের গলনাঙ্ক ও স্ফুটনাঙ্ক বেশি থাকে।',
    'রাসায়নিক': 'রাসায়নিক বিক্রিয়ার প্রকারভেদ:\n\n▸ সংযোজন: A + B → AB\n▸ বিয়োজন: AB → A + B\n▸ প্রতিস্থাপন: A + BC → AC + B\n▸ দ্বি-প্রতিস্থাপন: AB + CD → AD + CB\n▸ দহন: জ্বালানি + O₂ → CO₂ + H₂O',

    // Math
    'পিথাগোরাস': 'পিথাগোরাসের উপপাদ্য:\n\n▸ a² + b² = c²\n\nযেখানে c = অতিভুজ (সমকোণের বিপরীত বাহু)\n\nউদাহরণ:\nযদি a = 3, b = 4 হয়, তাহলে c = √(9 + 16) = √25 = 5',
    'ত্রিকোণমিতি': 'ত্রিকোণমিতির মৌলিক অনুপাতসমূহ:\n\n▸ sinθ = লম্ব / অতিভুজ\n▸ cosθ = ভূমি / অতিভুজ\n▸ tanθ = লম্ব / ভূমি\n\nগুরুত্বপূর্ণ সূত্র:\n▸ sin²θ + cos²θ = 1\n▸ 1 + tan²θ = sec²θ\n▸ 1 + cot²θ = cosec²θ',
    'বীজগণিত': 'গুরুত্বপূর্ণ বীজগণিতের সূত্র:\n\n▸ (a + b)² = a² + 2ab + b²\n▸ (a - b)² = a² - 2ab + b²\n▸ a² - b² = (a + b)(a - b)\n▸ (a + b)³ = a³ + 3a²b + 3ab² + b³\n\n💡 ফ্যাক্টরাইজেশনে এই সূত্রগুলো সবচেয়ে বেশি কাজে লাগে।',
    'লগারিদম': 'লগারিদমের সূত্রসমূহ:\n\n▸ logₐ(mn) = logₐm + logₐn\n▸ logₐ(m/n) = logₐm - logₐn\n▸ logₐ(mⁿ) = n · logₐm\n▸ logₐa = 1\n▸ logₐ1 = 0\n\n💡 ln = logₑ (প্রাকৃতিক লগারিদম, e ≈ 2.718)',

    // Study tips
    'পড়াশোনা': 'কার্যকরভাবে পড়াশোনার ৫টি বৈজ্ঞানিক পদ্ধতি:\n\n1️⃣ Spaced Repetition — নির্দিষ্ট বিরতিতে বারবার পড়া\n2️⃣ Active Recall — না দেখে মনে করার চেষ্টা করা\n3️⃣ Feynman Technique — সহজ ভাষায় অন্যকে শেখানো\n4️⃣ Pomodoro — ২৫ মিনিট পড়া, ৫ মিনিট বিশ্রাম\n5️⃣ Interleaving — বিভিন্ন বিষয় পালা করে পড়া',
    'পরীক্ষা': 'পরীক্ষায় A+ পাওয়ার কৌশল:\n\n✅ রুটিন তৈরি করো — প্রতিদিন নির্দিষ্ট সময়ে পড়ো\n✅ বোর্ড প্রশ্ন সমাধান করো — গত ১০ বছরের প্রশ্ন\n✅ সূত্র আলাদা করে লিখো — এক পাতায় সব সূত্র\n✅ মডেল টেস্ট দাও — সময় মেপে পরীক্ষা\n✅ আত্মবিশ্বাস রাখো — নিয়মিত রিভিশন করো',
    'রুটিন': 'SSC পরীক্ষার্থীদের জন্য আদর্শ রুটিন:\n\n🌅 সকাল ৫:০০-৭:০০ — কঠিন বিষয় (গণিত/বিজ্ঞান)\n📖 সকাল ৮:০০-১০:০০ — স্কুলের প্রস্তুতি\n🏫 স্কুল সময়\n📝 বিকাল ৪:০০-৬:০০ — হোমওয়ার্ক ও সৃজনশীল\n🔁 রাত ৮:০০-১০:০০ — রিভিশন ও মুখস্ত বিষয়\n\n💡 প্রতি ৫০ মিনিটে ১০ মিনিট বিশ্রাম নাও!',
};

const suggestedQuestions = [
    { text: 'গতির সমীকরণ কী?', icon: HiOutlineBeaker, color: 'from-violet-500 to-purple-600' },
    { text: 'পিথাগোরাসের উপপাদ্য', icon: HiOutlineCalculator, color: 'from-blue-500 to-indigo-600' },
    { text: 'পরীক্ষায় A+ পাওয়ার টিপস', icon: HiOutlineLightBulb, color: 'from-amber-500 to-orange-600' },
    { text: 'ত্রিকোণমিতির সূত্র', icon: HiOutlineBookOpen, color: 'from-emerald-500 to-teal-600' },
    { text: 'রুটিন কিভাবে বানাবো?', icon: HiOutlineAcademicCap, color: 'from-pink-500 to-rose-600' },
    { text: 'বীজগণিতের সূত্র', icon: HiOutlineCalculator, color: 'from-sky-500 to-blue-600' },
];

/**
 * Find best-matching response from knowledge base
 */
function getAIResponse(query) {
    const q = query.trim().toLowerCase();
    if (!q) return null;

    // Search knowledge base for keyword matches
    for (const [keyword, response] of Object.entries(knowledgeBase)) {
        if (q.includes(keyword.toLowerCase()) || keyword.toLowerCase().includes(q)) {
            return response;
        }
    }

    // Partial matching — check each word
    const words = q.split(/\s+/);
    for (const [keyword, response] of Object.entries(knowledgeBase)) {
        for (const word of words) {
            if (word.length > 2 && keyword.toLowerCase().includes(word)) {
                return response;
            }
        }
    }

    // Default fallback
    return `দুঃখিত, "${query}" সম্পর্কে আমার ডেটাবেসে এখনও তথ্য যোগ করা হয়নি। 😊\n\nতবে তুমি নিচের বিষয়গুলো সম্পর্কে জিজ্ঞেস করতে পারো:\n\n▸ গতি, বল, কাজ, ক্ষমতা (পদার্থবিজ্ঞান)\n▸ pH, আয়নিক বন্ধন, রাসায়নিক বিক্রিয়া (রসায়ন)\n▸ পিথাগোরাস, ত্রিকোণমিতি, বীজগণিত, লগারিদম (গণিত)\n▸ পড়াশোনা, পরীক্ষা, রুটিন (টিপস)`;
}


/* ============================================================
   Typing Indicator
   ============================================================ */
function TypingIndicator() {
    return (
        <div className="flex items-center gap-1.5 px-4 py-3">
            {[0, 1, 2].map((i) => (
                <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-brand-400"
                    animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
                />
            ))}
        </div>
    );
}


/* ============================================================
   AIChatPage Component
   ============================================================ */
export default function AIChatPage() {
    const [messages, setMessages] = useState([
        {
            id: 'welcome',
            role: 'ai',
            text: 'আসসালামু আলাইকুম! 👋 আমি Pani Pani Academyর AI সহকারী।\n\nতোমার যেকোনো পড়াশোনা সংক্রান্ত প্রশ্ন করতে পারো — পদার্থবিজ্ঞান, রসায়ন, গণিত, অথবা পরীক্ষার টিপস!\n\nনিচের প্রশ্নগুলো থেকে একটি বেছে নাও অথবা নিজে লিখো 👇',
            timestamp: new Date(),
        },
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    // Send message handler
    const handleSend = (text) => {
        const query = text || inputValue.trim();
        if (!query || isTyping) return;

        // Add user message
        const userMsg = {
            id: `user-${Date.now()}`,
            role: 'user',
            text: query,
            timestamp: new Date(),
        };
        setMessages((prev) => [...prev, userMsg]);
        setInputValue('');
        setIsTyping(true);

        // Simulate AI typing delay
        const delay = 800 + Math.random() * 1200;
        setTimeout(() => {
            const response = getAIResponse(query);
            const aiMsg = {
                id: `ai-${Date.now()}`,
                role: 'ai',
                text: response,
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, aiMsg]);
            setIsTyping(false);
        }, delay);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleReset = () => {
        setMessages([
            {
                id: 'welcome',
                role: 'ai',
                text: 'আসসালামু আলাইকুম! 👋 আমি Pani Pani Academyর AI সহকারী।\n\nতোমার যেকোনো পড়াশোনা সংক্রান্ত প্রশ্ন করতে পারো — পদার্থবিজ্ঞান, রসায়ন, গণিত, অথবা পরীক্ষার টিপস!\n\nনিচের প্রশ্নগুলো থেকে একটি বেছে নাও অথবা নিজে লিখো 👇',
                timestamp: new Date(),
            },
        ]);
        setIsTyping(false);
        setInputValue('');
    };

    const copyMessage = (text) => {
        navigator.clipboard.writeText(text);
    };

    return (
        <>
            {/* ====== Hero Section ====== */}
            <section className="relative bg-gradient-hero noise-overlay overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-32 right-[15%] w-96 h-96 bg-brand-500/[0.07] rounded-full blur-[140px]" />
                    <div className="absolute -bottom-20 left-[10%] w-72 h-72 bg-violet-500/[0.06] rounded-full blur-[120px]" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-500/[0.04] rounded-full blur-[150px]" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-flex items-center gap-2 glass-dark rounded-full px-5 py-2.5 mb-5"
                    >
                        <HiOutlineSparkles className="w-4 h-4 text-brand-400" />
                        <span className="text-brand-300 text-sm font-semibold">AI স্টাডি সহকারী</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white mb-3 tracking-tight"
                    >
                        তোমার পড়াশোনার{' '}
                        <span className="text-gradient-brand">AI বন্ধু</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-white/40 text-sm sm:text-base max-w-lg mx-auto"
                    >
                        সূত্র, সমাধান, এবং পরীক্ষার টিপস — যেকোনো প্রশ্ন করো, তাৎক্ষণিক উত্তর পাও!
                    </motion.p>
                </div>

                {/* Wave separator */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" className="w-full" preserveAspectRatio="none">
                        <path d="M0 60V30C360 0 720 50 1080 25C1260 12 1350 18 1440 20V60H0Z" fill="#f9fafb" />
                    </svg>
                </div>
            </section>

            {/* ====== Chat Interface ====== */}
            <section className="py-8 md:py-12 bg-gradient-section relative overflow-hidden min-h-[60vh]">
                <div className="absolute top-0 left-[25%] w-96 h-96 bg-brand-500/[0.02] rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 right-[10%] w-72 h-72 bg-violet-500/[0.02] rounded-full blur-[100px] pointer-events-none" />

                <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
                    {/* Chat Container */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="bg-white rounded-3xl shadow-card border border-slate-100/80 overflow-hidden"
                    >
                        {/* Chat Header */}
                        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
                                        <HiOutlineSparkles className="w-5 h-5 text-white" />
                                    </div>
                                    <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-white" />
                                </div>
                                <div>
                                    <h3 className="text-navy-800 font-bold text-sm sm:text-[15px]">রিফাত AI সহকারী</h3>
                                    <p className="text-green-500 text-[11px] font-medium flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                        সর্বদা অনলাইনে
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={handleReset}
                                className="flex items-center gap-1.5 text-slate-400 hover:text-brand-500 text-xs font-semibold px-3 py-2 rounded-xl hover:bg-brand-50 transition-all duration-200 cursor-pointer"
                                title="কথোপকথন রিসেট করো"
                            >
                                <HiOutlineArrowPath className="w-4 h-4" />
                                <span className="hidden sm:inline">রিসেট</span>
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="h-[450px] sm:h-[500px] overflow-y-auto px-4 sm:px-6 py-5 space-y-4 scroll-smooth" style={{ scrollbarWidth: 'thin' }}>
                            <AnimatePresence initial={false}>
                                {messages.map((msg) => (
                                    <motion.div
                                        key={msg.id}
                                        initial={{ opacity: 0, y: 12, scale: 0.97 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div className={`max-w-[85%] sm:max-w-[80%] group ${msg.role === 'user' ? 'order-2' : ''}`}>
                                            {/* Avatar + Bubble */}
                                            <div className={`flex items-start gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                                {/* Avatar */}
                                                <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold ${msg.role === 'ai'
                                                        ? 'bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-sm'
                                                        : 'bg-gradient-to-br from-accent-400 to-accent-600 text-white shadow-sm'
                                                    }`}>
                                                    {msg.role === 'ai' ? '🤖' : '👤'}
                                                </div>

                                                {/* Message Bubble */}
                                                <div className={`relative rounded-2xl px-4 py-3 ${msg.role === 'user'
                                                        ? 'bg-gradient-to-br from-brand-500 to-brand-600 text-white rounded-tr-md'
                                                        : 'bg-slate-50 text-navy-800 border border-slate-100 rounded-tl-md'
                                                    }`}>
                                                    <p className={`text-[13px] sm:text-sm leading-relaxed whitespace-pre-line ${msg.role === 'user' ? 'text-white/95' : 'text-navy-700'
                                                        }`}>
                                                        {msg.text}
                                                    </p>

                                                    {/* Timestamp + Copy */}
                                                    <div className={`flex items-center gap-2 mt-2 ${msg.role === 'user' ? 'justify-end' : 'justify-between'}`}>
                                                        <span className={`text-[10px] ${msg.role === 'user' ? 'text-white/40' : 'text-slate-300'}`}>
                                                            {msg.timestamp.toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })}
                                                        </span>
                                                        {msg.role === 'ai' && msg.id !== 'welcome' && (
                                                            <button
                                                                onClick={() => copyMessage(msg.text)}
                                                                className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-brand-500 transition-all cursor-pointer"
                                                                title="কপি করো"
                                                            >
                                                                <HiOutlineClipboardDocument className="w-3.5 h-3.5" />
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            {/* Typing indicator */}
                            <AnimatePresence>
                                {isTyping && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -5 }}
                                        className="flex items-start gap-2.5"
                                    >
                                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-sm shrink-0">
                                            <span className="text-xs">🤖</span>
                                        </div>
                                        <div className="bg-slate-50 rounded-2xl rounded-tl-md border border-slate-100">
                                            <TypingIndicator />
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Suggested Questions — only show when few messages */}
                        {messages.length <= 2 && (
                            <div className="px-4 sm:px-6 pb-3">
                                <p className="text-[11px] text-slate-300 font-semibold mb-2.5 uppercase tracking-wider">💡 প্রশ্ন বাছাই করো</p>
                                <div className="flex flex-wrap gap-2">
                                    {suggestedQuestions.map((q, i) => (
                                        <motion.button
                                            key={i}
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.4 + i * 0.06, duration: 0.35 }}
                                            onClick={() => handleSend(q.text)}
                                            disabled={isTyping}
                                            className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 bg-slate-50 hover:bg-brand-50 hover:text-brand-600 px-3.5 py-2 rounded-xl border border-slate-100 hover:border-brand-200 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <q.icon className="w-3.5 h-3.5" />
                                            {q.text}
                                        </motion.button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Input Area */}
                        <div className="px-4 sm:px-6 py-4 border-t border-slate-100 bg-gradient-to-r from-slate-50/50 to-white">
                            <div className="flex items-end gap-2.5">
                                <div className="flex-1 relative">
                                    <textarea
                                        ref={inputRef}
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        onKeyDown={handleKeyDown}
                                        placeholder="তোমার প্রশ্ন লিখো..."
                                        rows={1}
                                        className="w-full bg-white border border-slate-200 rounded-2xl px-4 py-3 pr-4 text-sm text-navy-800 placeholder:text-slate-300 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all resize-none"
                                        style={{ minHeight: '44px', maxHeight: '120px' }}
                                        onInput={(e) => {
                                            e.target.style.height = 'auto';
                                            e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
                                        }}
                                    />
                                </div>
                                <motion.button
                                    whileTap={{ scale: 0.92 }}
                                    onClick={() => handleSend()}
                                    disabled={!inputValue.trim() || isTyping}
                                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 cursor-pointer ${inputValue.trim() && !isTyping
                                            ? 'bg-gradient-cta text-white shadow-cta hover:shadow-cta-hover'
                                            : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                                        }`}
                                    aria-label="পাঠাও"
                                >
                                    <HiOutlinePaperAirplane className="w-5 h-5 -rotate-45" />
                                </motion.button>
                            </div>
                            <p className="text-[10px] text-slate-300 mt-2 text-center">
                                এটি একটি AI সিমুলেটর — উত্তর সম্পূর্ণ সঠিক নাও হতে পারে
                            </p>
                        </div>
                    </motion.div>

                    {/* Feature Cards Below Chat */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                        {[
                            {
                                icon: HiOutlineBeaker,
                                title: 'সূত্র ও সমীকরণ',
                                desc: 'পদার্থবিজ্ঞান, রসায়ন, গণিতের সকল গুরুত্বপূর্ণ সূত্র',
                                gradient: 'from-violet-500/10 to-purple-500/10',
                                border: 'border-violet-100',
                                iconColor: 'text-violet-500',
                            },
                            {
                                icon: HiOutlineCalculator,
                                title: 'সমস্যা সমাধান',
                                desc: 'ধাপে ধাপে গণিত সমস্যার বিস্তারিত সমাধান',
                                gradient: 'from-blue-500/10 to-indigo-500/10',
                                border: 'border-blue-100',
                                iconColor: 'text-blue-500',
                            },
                            {
                                icon: HiOutlineLightBulb,
                                title: 'পরীক্ষার টিপস',
                                desc: 'A+ পাওয়ার কৌশল, রুটিন, ও মুখস্ত করার পদ্ধতি',
                                gradient: 'from-amber-500/10 to-orange-500/10',
                                border: 'border-amber-100',
                                iconColor: 'text-amber-500',
                            },
                        ].map((card, idx) => (
                            <motion.div
                                key={card.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                className={`bg-gradient-to-br ${card.gradient} rounded-2xl p-5 border ${card.border} hover:shadow-card transition-all duration-300`}
                            >
                                <card.icon className={`w-7 h-7 ${card.iconColor} mb-3`} />
                                <h4 className="text-navy-800 font-bold text-sm mb-1.5">{card.title}</h4>
                                <p className="text-slate-400 text-xs leading-relaxed">{card.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ====== Bottom CTA ====== */}
            <section className="py-14 md:py-20 bg-gradient-hero noise-overlay relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-72 h-72 bg-brand-500/[0.06] rounded-full blur-[120px]" />
                    <div className="absolute bottom-0 right-1/4 w-60 h-60 bg-accent-500/[0.05] rounded-full blur-[100px]" />
                </div>

                <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="inline-flex items-center gap-2 glass-dark rounded-full px-5 py-2.5 mb-6">
                            <HiOutlineChatBubbleLeftRight className="w-4 h-4 text-brand-400" />
                            <span className="text-brand-300 text-sm font-semibold">আরো শিখতে চাও?</span>
                        </div>

                        <h2 className="text-2xl sm:text-3xl md:text-[2.3rem] font-extrabold text-white mb-4 leading-tight tracking-tight">
                            ফ্রি কোর্সে ভর্তি হও,{' '}
                            <span className="text-gradient-brand">ভিডিও ক্লাস দেখো!</span>
                        </h2>
                        <p className="text-white/40 text-sm sm:text-base mb-8 max-w-lg mx-auto leading-relaxed">
                            AI সহকারীর পাশাপাশি ভিডিও ক্লাস, লেকচার শিট, এবং মডেল টেস্ট দিয়ে তোমার প্রস্তুতি সম্পূর্ণ করো
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                            <Link
                                to="/ssc-2026-free"
                                className="inline-flex items-center gap-2 bg-gradient-cta text-white font-bold text-sm px-7 py-3.5 rounded-2xl shadow-cta hover:shadow-cta-hover transition-all duration-300 hover:scale-105"
                            >
                                🚀 ফ্রি কোর্সে ভর্তি হও
                            </Link>
                            <Link
                                to="/blog"
                                className="inline-flex items-center gap-2 text-white/70 hover:text-white font-bold text-sm px-7 py-3.5 rounded-2xl border border-white/15 hover:border-white/30 hover:bg-white/[0.05] transition-all"
                            >
                                📚 ব্লগ ও রিসোর্স →
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
