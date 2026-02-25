import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    HiOutlineHashtag,
    HiOutlineSpeakerWave,
    HiOutlinePaperAirplane,
    HiOutlineFaceSmile,
    HiOutlinePlusCircle,
    HiOutlinePhoto,
    HiOutlineMagnifyingGlass,
    HiOutlineBell,
    HiOutlineUserGroup,
    HiOutlineCog6Tooth,
    HiOutlineChevronDown,
    HiOutlineXMark,
    HiOutlineHandThumbUp,
    HiOutlineHeart,
    HiOutlineFire,
    HiOutlineBookOpen,
    HiOutlineArrowLeftOnRectangle,
    HiOutlineTrash,
    HiOutlinePencilSquare,
    HiOutlineEllipsisHorizontal,
    HiOutlineAtSymbol,
    HiOutlineMapPin,
    HiOutlineGif,
} from 'react-icons/hi2';

/* ============================================================
   Mock Data
   ============================================================ */
const currentUser = {
    id: 'u1',
    name: 'Walid Islam Anonto',
    avatar: null,
    initials: 'আ',
    status: 'online',
    role: 'student',
    color: 'bg-brand-500',
};

const channelCategories = [
    {
        name: '📢 সাধারণ',
        channels: [
            { id: 'general', name: 'সাধারণ-আলোচনা', icon: 'hash', unread: 3, description: 'যেকোনো বিষয়ে আলোচনা করো' },
            { id: 'announcements', name: 'ঘোষণা', icon: 'hash', unread: 1, description: 'রিফাত ভাইয়ের গুরুত্বপূর্ণ ঘোষণা', locked: true },
            { id: 'introductions', name: 'পরিচয়-দাও', icon: 'hash', unread: 0, description: 'নিজের পরিচয় দাও এখানে' },
        ],
    },
    {
        name: '📚 পড়াশোনা',
        channels: [
            { id: 'physics', name: 'পদার্থবিজ্ঞান', icon: 'hash', unread: 5, description: 'পদার্থবিজ্ঞান সংক্রান্ত আলোচনা ⚛️' },
            { id: 'chemistry', name: 'রসায়ন', icon: 'hash', unread: 0, description: 'রসায়ন সংক্রান্ত আলোচনা 🧪' },
            { id: 'math', name: 'গণিত', icon: 'hash', unread: 2, description: 'গণিত সমস্যা ও সমাধান 📐' },
            { id: 'english', name: 'ইংরেজি', icon: 'hash', unread: 0, description: 'English discussion & questions 📖' },
        ],
    },
    {
        name: '🎮 বিনোদন',
        channels: [
            { id: 'memes', name: 'মিমস', icon: 'hash', unread: 8, description: 'শুধু মিমস ও মজা 😂' },
            { id: 'off-topic', name: 'অফ-টপিক', icon: 'hash', unread: 0, description: 'পড়াশোনা ছাড়া অন্য কথা' },
        ],
    },
    {
        name: '🔊 ভয়েস চ্যানেল',
        channels: [
            { id: 'study-room', name: 'স্টাডি রুম', icon: 'voice', unread: 0, description: 'একসাথে পড়াশোনা করো', usersIn: 3 },
            { id: 'chill-zone', name: 'চিল জোন', icon: 'voice', unread: 0, description: 'আড্ডা মারো', usersIn: 0 },
        ],
    },
];

const onlineUsers = [
    { id: 'u0', name: 'রিফাত ভাই', initials: 'রি', status: 'online', role: 'admin', color: 'bg-red-500', badge: '👑' },
    { id: 'u1', name: 'Walid Islam Anonto', initials: 'আ', status: 'online', role: 'student', color: 'bg-brand-500' },
    { id: 'u2', name: 'সাদিয়া রহমান', initials: 'সা', status: 'online', role: 'moderator', color: 'bg-violet-500', badge: '🛡️' },
    { id: 'u3', name: 'তানভীর আহমেদ', initials: 'তা', status: 'online', role: 'student', color: 'bg-emerald-500' },
    { id: 'u4', name: 'নাফিসা ইসলাম', initials: 'না', status: 'online', role: 'student', color: 'bg-pink-500' },
    { id: 'u5', name: 'রাকিব হাসান', initials: 'রা', status: 'idle', role: 'student', color: 'bg-amber-500' },
    { id: 'u6', name: 'ফাতেমা খাতুন', initials: 'ফা', status: 'idle', role: 'student', color: 'bg-cyan-500' },
    { id: 'u7', name: 'মাহমুদ হোসেন', initials: 'মা', status: 'dnd', role: 'student', color: 'bg-indigo-500' },
    { id: 'u8', name: 'জেরিন তাসনিম', initials: 'জে', status: 'offline', role: 'student', color: 'bg-slate-500' },
    { id: 'u9', name: 'ইমরান খান', initials: 'ই', status: 'offline', role: 'student', color: 'bg-teal-500' },
];

const roleLabels = { admin: 'অ্যাডমিন', moderator: 'মডারেটর', student: 'শিক্ষার্থী' };
const roleColors = { admin: 'text-red-400', moderator: 'text-violet-400', student: 'text-white/70' };

const initialMessages = {
    general: [
        { id: 'm1', userId: 'u0', text: 'আসসালামু আলাইকুম সবাই! 👋 আজকের ক্লাস রাত ৯টায় হবে। Physics Chapter 5 — গতি ও সরণ। সবাই রেডি থাকো!', timestamp: '09:15 AM', reactions: [{ emoji: '👍', count: 12, reacted: true }, { emoji: '🔥', count: 5, reacted: false }], pinned: true },
        { id: 'm2', userId: 'u3', text: 'রেডি ভাই! 🔥 গতকালের ক্লাসটা অনেক ভালো ছিলো।', timestamp: '09:18 AM', reactions: [{ emoji: '❤️', count: 3, reacted: false }] },
        { id: 'm3', userId: 'u4', text: 'ভাইয়া, গতকালের অনুশীলনপত্রটা কোথায় পাবো?', timestamp: '09:22 AM', reactions: [] },
        { id: 'm4', userId: 'u0', text: 'ব্লগ পেইজে আপলোড করা আছে। পদার্থবিজ্ঞান ক্যাটাগরিতে দেখো।', timestamp: '09:24 AM', reactions: [{ emoji: '👍', count: 2, reacted: false }] },
        { id: 'm5', userId: 'u2', text: 'একটা গুরুত্বপূর্ণ নোটিশ — আগামীকাল মডেল টেস্ট হবে। সিলেবাস: Chapter 1-5। সবাই প্রস্তুত হও! 📝', timestamp: '10:30 AM', reactions: [{ emoji: '📝', count: 8, reacted: true }, { emoji: '😰', count: 4, reacted: false }] },
        { id: 'm6', userId: 'u5', text: 'Chapter 4 এর সূত্রগুলো একটু কনফিউজিং লাগছে। কেউ হেল্প করতে পারবে?', timestamp: '10:45 AM', reactions: [] },
        { id: 'm7', userId: 'u3', text: '```\nবল = ভর × ত্বরণ (F = ma)\nকাজ = বল × সরণ (W = Fd)\nক্ষমতা = কাজ / সময় (P = W/t)\n```\nএগুলো মনে রাখো! 💪', timestamp: '10:48 AM', reactions: [{ emoji: '🧠', count: 6, reacted: true }, { emoji: '❤️', count: 3, reacted: false }] },
        { id: 'm8', userId: 'u4', text: 'ধন্যবাদ তানভীর! অনেক কাজে লাগলো। 🙏', timestamp: '10:52 AM', reactions: [] },
        { id: 'm9', userId: 'u6', text: 'আজকের ক্লাসে কি নোট নেওয়ার দরকার হবে?', timestamp: '11:05 AM', reactions: [] },
        { id: 'm10', userId: 'u0', text: 'হ্যাঁ, নোটবুক রেডি রাখো। আজ অনেক গুরুত্বপূর্ণ ফর্মুলা আসবে। আর যারা AI সহকারী ব্যবহার করো নি, তারা একবার ট্রাই করে দেখো — সূত্র মনে রাখতে খুব হেল্পফুল! 🤖', timestamp: '11:10 AM', reactions: [{ emoji: '👍', count: 9, reacted: false }, { emoji: '🤖', count: 4, reacted: false }] },
    ],
    physics: [
        { id: 'p1', userId: 'u0', text: '⚛️ পদার্থবিজ্ঞান চ্যানেলে স্বাগতম! এখানে physics related সকল প্রশ্ন ও উত্তর শেয়ার করো।', timestamp: '08:00 AM', reactions: [{ emoji: '⚛️', count: 15, reacted: true }], pinned: true },
        { id: 'p2', userId: 'u3', text: 'নিউটনের তৃতীয় সূত্র: প্রত্যেক ক্রিয়ারই একটি সমান ও বিপরীত প্রতিক্রিয়া আছে। — এটা কি শুধু স্পর্শ বলের ক্ষেত্রে প্রযোজ্য?', timestamp: '09:30 AM', reactions: [] },
        { id: 'p3', userId: 'u0', text: 'না, এটি সকল প্রকার বলের ক্ষেত্রে প্রযোজ্য — মহাকর্ষ, তড়িৎ, চুম্বক সব ক্ষেত্রে। চাঁদ পৃথিবীকে যে বলে আকর্ষণ করে, পৃথিবীও চাঁদকে একই বলে আকর্ষণ করে! 🌍🌙', timestamp: '09:35 AM', reactions: [{ emoji: '🧠', count: 7, reacted: false }, { emoji: '👏', count: 4, reacted: false }] },
    ],
    math: [
        { id: 'mt1', userId: 'u0', text: '📐 গণিত চ্যানেল! সমস্যা পোস্ট করো, সমাধান পাও।', timestamp: '08:00 AM', reactions: [{ emoji: '📐', count: 10, reacted: false }], pinned: true },
        { id: 'mt2', userId: 'u5', text: 'sin²θ + cos²θ = 1 এই আইডেন্টিটি কিভাবে প্রমাণ করবো?', timestamp: '11:00 AM', reactions: [] },
        { id: 'mt3', userId: 'u2', text: 'পিথাগোরাসের উপপাদ্য ব্যবহার করো! একক বৃত্তে (unit circle এ) কর্ণ = 1, ভূমি = cosθ, লম্ব = sinθ। তাহলে:\nsin²θ + cos²θ = 1² = 1 ✅', timestamp: '11:08 AM', reactions: [{ emoji: '🎯', count: 5, reacted: false }, { emoji: '❤️', count: 3, reacted: false }] },
    ],
    memes: [
        { id: 'mm1', userId: 'u3', text: 'পরীক্ষার আগের রাতে: "আমি সব পড়ে ফেলবো!" 📚\nপরীক্ষার দিন: "এটা কোন চ্যাপ্টার থেকে এসেছে?" 😭', timestamp: '10:00 AM', reactions: [{ emoji: '😂', count: 18, reacted: true }, { emoji: '💀', count: 7, reacted: false }] },
        { id: 'mm2', userId: 'u4', text: 'শিক্ষক: "এটা খুব সহজ"\nআমি: 👁️👄👁️', timestamp: '10:15 AM', reactions: [{ emoji: '😂', count: 12, reacted: false }, { emoji: '🤣', count: 9, reacted: false }] },
        { id: 'mm3', userId: 'u5', text: 'রিফাত ভাই যখন বলে "এটা পরীক্ষায় কমন আসবে" 📝🔥\nআমরা সবাই: *পেন তুলে নেয়* ✍️', timestamp: '10:30 AM', reactions: [{ emoji: '🔥', count: 14, reacted: true }, { emoji: '✍️', count: 8, reacted: false }] },
    ],
};

const emojiPickerEmojis = ['👍', '❤️', '🔥', '😂', '😢', '🎉', '🧠', '👏', '📝', '✅', '⚡', '🙏', '💯', '🤔', '😰', '💪'];

/* ============================================================
   Helpers
   ============================================================ */
function getUser(id) {
    return onlineUsers.find((u) => u.id === id) || currentUser;
}

function statusColor(status) {
    if (status === 'online') return 'bg-green-400';
    if (status === 'idle') return 'bg-amber-400';
    if (status === 'dnd') return 'bg-red-400';
    return 'bg-slate-400';
}

/* ============================================================
   ChatroomPage Component
   ============================================================ */
export default function ChatroomPage() {
    const [activeChannel, setActiveChannel] = useState('general');
    const [messages, setMessages] = useState(initialMessages);
    const [inputText, setInputText] = useState('');
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [showMembers, setShowMembers] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [typingUsers, setTypingUsers] = useState([]);
    const [editingMessageId, setEditingMessageId] = useState(null);
    const [editText, setEditText] = useState('');
    const [contextMenu, setContextMenu] = useState(null);
    const [collapsedCategories, setCollapsedCategories] = useState({});
    const [showMobileSidebar, setShowMobileSidebar] = useState(false);
    const [replyingTo, setReplyingTo] = useState(null);

    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    const activeChannelData = channelCategories
        .flatMap((cat) => cat.channels)
        .find((c) => c.id === activeChannel);

    const channelMessages = messages[activeChannel] || [];

    // Auto-scroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [channelMessages.length]);

    // Simulate typing
    const simulateTyping = useCallback(() => {
        const randomUser = onlineUsers.filter(u => u.id !== 'u1' && u.status === 'online')[Math.floor(Math.random() * 3)];
        if (randomUser) {
            setTypingUsers([randomUser.name]);
            setTimeout(() => setTypingUsers([]), 2500);
        }
    }, []);

    // Send message
    const handleSend = () => {
        const text = inputText.trim();
        if (!text) return;

        const newMsg = {
            id: `msg-${Date.now()}`,
            userId: 'u1',
            text,
            timestamp: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase(),
            reactions: [],
            replyTo: replyingTo,
        };

        setMessages((prev) => ({
            ...prev,
            [activeChannel]: [...(prev[activeChannel] || []), newMsg],
        }));
        setInputText('');
        setReplyingTo(null);
        inputRef.current?.focus();

        // Simulate someone typing after a delay
        setTimeout(simulateTyping, 1500);
    };

    // Reactions
    const toggleReaction = (msgId, emoji) => {
        setMessages((prev) => ({
            ...prev,
            [activeChannel]: prev[activeChannel].map((msg) => {
                if (msg.id !== msgId) return msg;
                const existing = msg.reactions.find((r) => r.emoji === emoji);
                if (existing) {
                    if (existing.reacted) {
                        return {
                            ...msg,
                            reactions: msg.reactions.map((r) =>
                                r.emoji === emoji ? { ...r, count: r.count - 1, reacted: false } : r
                            ).filter((r) => r.count > 0),
                        };
                    }
                    return {
                        ...msg,
                        reactions: msg.reactions.map((r) =>
                            r.emoji === emoji ? { ...r, count: r.count + 1, reacted: true } : r
                        ),
                    };
                }
                return { ...msg, reactions: [...msg.reactions, { emoji, count: 1, reacted: true }] };
            }),
        }));
    };

    // Delete message
    const deleteMessage = (msgId) => {
        setMessages((prev) => ({
            ...prev,
            [activeChannel]: prev[activeChannel].filter((m) => m.id !== msgId),
        }));
        setContextMenu(null);
    };

    // Edit message
    const startEdit = (msg) => {
        setEditingMessageId(msg.id);
        setEditText(msg.text);
        setContextMenu(null);
    };

    const saveEdit = (msgId) => {
        setMessages((prev) => ({
            ...prev,
            [activeChannel]: prev[activeChannel].map((m) =>
                m.id === msgId ? { ...m, text: editText, edited: true } : m
            ),
        }));
        setEditingMessageId(null);
        setEditText('');
    };

    // Toggle category
    const toggleCategory = (catName) => {
        setCollapsedCategories((prev) => ({ ...prev, [catName]: !prev[catName] }));
    };

    // Render message text (with code blocks)
    const renderText = (text) => {
        const parts = text.split(/(```[\s\S]*?```)/g);
        return parts.map((part, i) => {
            if (part.startsWith('```') && part.endsWith('```')) {
                const code = part.slice(3, -3).trim();
                return (
                    <pre key={i} className="bg-[#1a1b2e] rounded-lg p-3 mt-2 mb-1 text-sm text-green-300 font-mono overflow-x-auto border border-white/5">
                        <code>{code}</code>
                    </pre>
                );
            }
            return <span key={i} className="whitespace-pre-wrap break-words">{part}</span>;
        });
    };

    return (
        <div className="h-screen flex bg-[#0f1021] text-white overflow-hidden">
            {/* ============ Left Sidebar — Channels ============ */}
            <aside className={`${showMobileSidebar ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:relative z-40 md:z-auto w-64 h-full flex flex-col bg-[#141527] border-r border-white/[0.06] transition-transform duration-300`}>
                {/* Server Header */}
                <div className="px-4 h-14 flex items-center justify-between border-b border-white/[0.06] shrink-0">
                    <Link to="/" className="flex items-center gap-2.5 group">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-extrabold text-xs shadow-lg">
                            রি
                        </div>
                        <span className="font-extrabold text-sm text-white/90 group-hover:text-white transition-colors">Pani Pani Academy</span>
                    </Link>
                    <button
                        onClick={() => setShowMobileSidebar(false)}
                        className="md:hidden text-white/40 hover:text-white p-1 cursor-pointer"
                    >
                        <HiOutlineXMark className="w-5 h-5" />
                    </button>
                </div>

                {/* Channel List */}
                <div className="flex-1 overflow-y-auto py-3 px-2 scrollbar-thin">
                    {channelCategories.map((cat) => (
                        <div key={cat.name} className="mb-2">
                            <button
                                onClick={() => toggleCategory(cat.name)}
                                className="w-full flex items-center gap-1 px-1.5 py-1 text-[11px] font-bold text-white/30 hover:text-white/60 uppercase tracking-wider cursor-pointer transition-colors"
                            >
                                <HiOutlineChevronDown className={`w-3 h-3 transition-transform ${collapsedCategories[cat.name] ? '-rotate-90' : ''}`} />
                                {cat.name}
                            </button>

                            <AnimatePresence>
                                {!collapsedCategories[cat.name] && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.15 }}
                                    >
                                        {cat.channels.map((ch) => (
                                            <button
                                                key={ch.id}
                                                onClick={() => { setActiveChannel(ch.id); setShowMobileSidebar(false); }}
                                                className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-150 cursor-pointer group mb-0.5 ${activeChannel === ch.id
                                                        ? 'bg-white/[0.1] text-white'
                                                        : 'text-white/30 hover:text-white/70 hover:bg-white/[0.04]'
                                                    }`}
                                            >
                                                {ch.icon === 'voice' ? (
                                                    <HiOutlineSpeakerWave className="w-4 h-4 shrink-0" />
                                                ) : (
                                                    <HiOutlineHashtag className="w-4 h-4 shrink-0" />
                                                )}
                                                <span className="truncate flex-1 text-left">{ch.name}</span>
                                                {ch.unread > 0 && (
                                                    <span className="bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0">{ch.unread}</span>
                                                )}
                                                {ch.icon === 'voice' && ch.usersIn > 0 && (
                                                    <span className="text-[10px] text-green-400 font-bold shrink-0">{ch.usersIn}👤</span>
                                                )}
                                                {ch.locked && <span className="text-[10px] shrink-0">🔒</span>}
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>

                {/* User Panel */}
                <div className="px-2.5 py-2.5 bg-[#0d0e1c] border-t border-white/[0.06] flex items-center gap-2.5 shrink-0">
                    <div className="relative">
                        <div className={`w-9 h-9 rounded-full ${currentUser.color} flex items-center justify-center text-white font-bold text-xs`}>
                            {currentUser.initials}
                        </div>
                        <div className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 ${statusColor(currentUser.status)} rounded-full border-2 border-[#0d0e1c]`} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-white/90 truncate">{currentUser.name}</p>
                        <p className="text-[10px] text-white/30">অনলাইন</p>
                    </div>
                    <button className="text-white/30 hover:text-white/60 p-1 cursor-pointer transition-colors">
                        <HiOutlineCog6Tooth className="w-4 h-4" />
                    </button>
                </div>
            </aside>

            {/* Mobile Overlay */}
            {showMobileSidebar && (
                <div
                    className="fixed inset-0 bg-black/60 z-30 md:hidden"
                    onClick={() => setShowMobileSidebar(false)}
                />
            )}

            {/* ============ Main Chat Area ============ */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Channel Header */}
                <header className="h-14 px-4 flex items-center justify-between border-b border-white/[0.06] bg-[#12132a]/80 backdrop-blur-lg shrink-0">
                    <div className="flex items-center gap-3 min-w-0">
                        <button
                            onClick={() => setShowMobileSidebar(true)}
                            className="md:hidden text-white/40 hover:text-white p-1 cursor-pointer"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                        </button>
                        <HiOutlineHashtag className="w-5 h-5 text-white/30 shrink-0" />
                        <div className="min-w-0">
                            <h2 className="text-sm font-bold text-white/90 truncate">{activeChannelData?.name || activeChannel}</h2>
                        </div>
                        {activeChannelData?.description && (
                            <>
                                <div className="hidden sm:block w-px h-5 bg-white/10" />
                                <p className="hidden sm:block text-[11px] text-white/25 truncate max-w-xs">{activeChannelData.description}</p>
                            </>
                        )}
                    </div>
                    <div className="flex items-center gap-1.5">
                        <button className="p-2 rounded-lg text-white/30 hover:text-white/70 hover:bg-white/[0.06] transition-all cursor-pointer" title="পিন করা বার্তা">
                            <HiOutlineMapPin className="w-4.5 h-4.5" />
                        </button>
                        <button
                            onClick={() => setShowSearch(!showSearch)}
                            className={`p-2 rounded-lg transition-all cursor-pointer ${showSearch ? 'bg-white/10 text-white' : 'text-white/30 hover:text-white/70 hover:bg-white/[0.06]'}`}
                            title="খুঁজো"
                        >
                            <HiOutlineMagnifyingGlass className="w-4.5 h-4.5" />
                        </button>
                        <button className="p-2 rounded-lg text-white/30 hover:text-white/70 hover:bg-white/[0.06] transition-all cursor-pointer" title="নোটিফিকেশন">
                            <HiOutlineBell className="w-4.5 h-4.5" />
                        </button>
                        <button
                            onClick={() => setShowMembers(!showMembers)}
                            className={`p-2 rounded-lg transition-all cursor-pointer ${showMembers ? 'bg-white/10 text-white' : 'text-white/30 hover:text-white/70 hover:bg-white/[0.06]'}`}
                            title="সদস্যরা"
                        >
                            <HiOutlineUserGroup className="w-4.5 h-4.5" />
                        </button>
                    </div>
                </header>

                {/* Search Bar */}
                <AnimatePresence>
                    {showSearch && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="border-b border-white/[0.06] bg-[#12132a] overflow-hidden"
                        >
                            <div className="px-4 py-2.5">
                                <div className="relative">
                                    <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                                    <input
                                        type="text"
                                        placeholder="বার্তা খুঁজো..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full bg-white/[0.06] border border-white/[0.06] rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-500/40 transition-colors"
                                        autoFocus
                                    />
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="flex-1 flex overflow-hidden">
                    {/* Messages */}
                    <div className="flex-1 flex flex-col min-w-0">
                        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-0.5 scrollbar-thin">
                            {/* Pinned Messages indicator */}
                            {channelMessages.some((m) => m.pinned) && (
                                <div className="flex items-center gap-2 text-[11px] text-amber-400/70 bg-amber-500/[0.06] border border-amber-500/10 rounded-lg px-3.5 py-2 mb-3">
                                    <HiOutlineMapPin className="w-3.5 h-3.5 shrink-0" />
                                    <span className="font-semibold">{channelMessages.filter(m => m.pinned).length}টি পিন করা বার্তা আছে</span>
                                </div>
                            )}

                            {/* Messages */}
                            {channelMessages
                                .filter((m) => !searchQuery || m.text.toLowerCase().includes(searchQuery.toLowerCase()))
                                .map((msg, idx, arr) => {
                                    const user = getUser(msg.userId);
                                    const prevMsg = arr[idx - 1];
                                    const isGrouped = prevMsg?.userId === msg.userId;
                                    const isOwn = msg.userId === 'u1';

                                    return (
                                        <motion.div
                                            key={msg.id}
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.15 }}
                                            className={`group relative flex gap-3 px-2 py-0.5 rounded-lg hover:bg-white/[0.02] transition-colors ${!isGrouped ? 'mt-3 pt-1' : ''} ${msg.pinned ? 'border-l-2 border-amber-500/40 pl-3' : ''}`}
                                            onContextMenu={(e) => {
                                                if (isOwn) {
                                                    e.preventDefault();
                                                    setContextMenu({ x: e.clientX, y: e.clientY, msgId: msg.id, msg });
                                                }
                                            }}
                                        >
                                            {/* Avatar or spacer */}
                                            {!isGrouped ? (
                                                <div className="relative shrink-0 mt-0.5">
                                                    <div className={`w-10 h-10 rounded-full ${user.color} flex items-center justify-center text-white font-bold text-xs`}>
                                                        {user.initials}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="w-10 shrink-0" />
                                            )}

                                            {/* Content */}
                                            <div className="flex-1 min-w-0">
                                                {!isGrouped && (
                                                    <div className="flex items-center gap-2 mb-0.5">
                                                        <span className={`text-[13px] font-bold ${roleColors[user.role] || 'text-white/70'} hover:underline cursor-pointer`}>
                                                            {user.name}
                                                        </span>
                                                        {user.badge && <span className="text-xs">{user.badge}</span>}
                                                        <span className="text-[10px] text-white/15 font-medium">{msg.timestamp}</span>
                                                        {msg.pinned && <span className="text-[9px] bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded font-bold">📌 পিন</span>}
                                                    </div>
                                                )}

                                                {/* Reply Reference */}
                                                {msg.replyTo && (
                                                    <div className="flex items-center gap-2 text-[11px] text-white/20 mb-1 pl-2 border-l-2 border-white/10">
                                                        <span className="font-semibold text-white/30">↩ {getUser(msg.replyTo.userId).name}</span>
                                                        <span className="truncate">{msg.replyTo.text}</span>
                                                    </div>
                                                )}

                                                {/* Message Body */}
                                                {editingMessageId === msg.id ? (
                                                    <div className="mt-1">
                                                        <input
                                                            type="text"
                                                            value={editText}
                                                            onChange={(e) => setEditText(e.target.value)}
                                                            onKeyDown={(e) => { if (e.key === 'Enter') saveEdit(msg.id); if (e.key === 'Escape') setEditingMessageId(null); }}
                                                            className="w-full bg-white/[0.06] border border-brand-500/30 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                                                            autoFocus
                                                        />
                                                        <p className="text-[10px] text-white/20 mt-1">Enter দিয়ে সেভ করো • Escape দিয়ে বাতিল করো</p>
                                                    </div>
                                                ) : (
                                                    <p className="text-[13.5px] text-white/70 leading-relaxed">
                                                        {renderText(msg.text)}
                                                        {msg.edited && <span className="text-[10px] text-white/15 ml-1">(সম্পাদিত)</span>}
                                                    </p>
                                                )}

                                                {/* Reactions */}
                                                {msg.reactions.length > 0 && (
                                                    <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                                                        {msg.reactions.map((r) => (
                                                            <button
                                                                key={r.emoji}
                                                                onClick={() => toggleReaction(msg.id, r.emoji)}
                                                                className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-xs transition-all cursor-pointer ${r.reacted
                                                                        ? 'bg-brand-500/20 border border-brand-500/30 text-brand-300'
                                                                        : 'bg-white/[0.04] border border-white/[0.06] text-white/40 hover:bg-white/[0.08]'
                                                                    }`}
                                                            >
                                                                <span>{r.emoji}</span>
                                                                <span className="font-bold text-[11px]">{r.count}</span>
                                                            </button>
                                                        ))}
                                                        {/* Quick add reaction */}
                                                        <button
                                                            onClick={() => toggleReaction(msg.id, '👍')}
                                                            className="w-6 h-6 rounded-md bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-white/20 hover:text-white/40 hover:bg-white/[0.08] transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                                                        >
                                                            <HiOutlineFaceSmile className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Hover Actions */}
                                            <div className="absolute right-2 -top-3 opacity-0 group-hover:opacity-100 transition-all">
                                                <div className="flex items-center bg-[#1a1b30] border border-white/[0.08] rounded-lg shadow-xl">
                                                    {emojiPickerEmojis.slice(0, 4).map((emoji) => (
                                                        <button
                                                            key={emoji}
                                                            onClick={() => toggleReaction(msg.id, emoji)}
                                                            className="p-1.5 hover:bg-white/[0.08] text-sm transition-colors cursor-pointer first:rounded-l-lg"
                                                            title={emoji}
                                                        >
                                                            {emoji}
                                                        </button>
                                                    ))}
                                                    <button
                                                        onClick={() => setReplyingTo({ userId: msg.userId, text: msg.text.slice(0, 50) })}
                                                        className="p-1.5 hover:bg-white/[0.08] text-white/30 hover:text-white/60 transition-colors cursor-pointer"
                                                        title="রিপ্লাই"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" /></svg>
                                                    </button>
                                                    {isOwn && (
                                                        <>
                                                            <button
                                                                onClick={() => startEdit(msg)}
                                                                className="p-1.5 hover:bg-white/[0.08] text-white/30 hover:text-white/60 transition-colors cursor-pointer"
                                                                title="সম্পাদনা"
                                                            >
                                                                <HiOutlinePencilSquare className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                onClick={() => deleteMessage(msg.id)}
                                                                className="p-1.5 hover:bg-red-500/20 text-white/30 hover:text-red-400 transition-colors cursor-pointer last:rounded-r-lg"
                                                                title="মুছে ফেলো"
                                                            >
                                                                <HiOutlineTrash className="w-4 h-4" />
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}

                            {/* Typing indicator */}
                            {typingUsers.length > 0 && (
                                <div className="flex items-center gap-2 px-4 py-2 text-white/30 text-xs">
                                    <div className="flex gap-0.5">
                                        <span className="w-1.5 h-1.5 bg-white/30 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                        <span className="w-1.5 h-1.5 bg-white/30 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <span className="w-1.5 h-1.5 bg-white/30 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                    </div>
                                    <span className="font-semibold">{typingUsers.join(', ')}</span> টাইপ করছে...
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Reply Bar */}
                        <AnimatePresence>
                            {replyingTo && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="px-4 bg-[#12132a] border-t border-white/[0.04] overflow-hidden"
                                >
                                    <div className="flex items-center justify-between py-2">
                                        <div className="flex items-center gap-2 text-xs text-white/30">
                                            <span>↩</span>
                                            <span className="font-bold text-white/50">{getUser(replyingTo.userId).name}</span>
                                            <span className="truncate max-w-xs">{replyingTo.text}</span>
                                        </div>
                                        <button onClick={() => setReplyingTo(null)} className="text-white/20 hover:text-white/50 cursor-pointer">
                                            <HiOutlineXMark className="w-4 h-4" />
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Input Area */}
                        <div className="px-4 pb-4 pt-1 shrink-0">
                            <div className="relative bg-[#1a1b30] border border-white/[0.06] rounded-2xl">
                                <div className="flex items-center gap-1 px-3">
                                    <button className="p-2 text-white/20 hover:text-white/50 transition-colors cursor-pointer" title="ফাইল যোগ করো">
                                        <HiOutlinePlusCircle className="w-5 h-5" />
                                    </button>
                                    <input
                                        ref={inputRef}
                                        type="text"
                                        value={inputText}
                                        onChange={(e) => setInputText(e.target.value)}
                                        onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                                        placeholder={`#${activeChannelData?.name || activeChannel} এ বার্তা পাঠাও`}
                                        className="flex-1 bg-transparent py-3.5 text-sm text-white placeholder:text-white/15 focus:outline-none"
                                    />
                                    <button className="p-2 text-white/20 hover:text-white/50 transition-colors cursor-pointer" title="GIF">
                                        <HiOutlineGif className="w-5 h-5" />
                                    </button>
                                    <div className="relative">
                                        <button
                                            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                                            className={`p-2 transition-colors cursor-pointer ${showEmojiPicker ? 'text-brand-400' : 'text-white/20 hover:text-white/50'}`}
                                            title="ইমোজি"
                                        >
                                            <HiOutlineFaceSmile className="w-5 h-5" />
                                        </button>
                                        {/* Emoji Picker */}
                                        <AnimatePresence>
                                            {showEmojiPicker && (
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                                                    className="absolute bottom-12 right-0 bg-[#1e1f38] border border-white/[0.08] rounded-xl shadow-2xl p-3 w-64 z-50"
                                                >
                                                    <p className="text-[10px] text-white/20 font-bold uppercase tracking-wider mb-2 px-1">ইমোজি</p>
                                                    <div className="grid grid-cols-8 gap-0.5">
                                                        {emojiPickerEmojis.map((emoji) => (
                                                            <button
                                                                key={emoji}
                                                                onClick={() => { setInputText((prev) => prev + emoji); setShowEmojiPicker(false); }}
                                                                className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white/[0.08] text-lg transition-colors cursor-pointer"
                                                            >
                                                                {emoji}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                    {inputText.trim() && (
                                        <motion.button
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            onClick={handleSend}
                                            className="p-2 text-brand-400 hover:text-brand-300 transition-colors cursor-pointer"
                                        >
                                            <HiOutlinePaperAirplane className="w-5 h-5" />
                                        </motion.button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ============ Right Sidebar — Members ============ */}
                    <AnimatePresence>
                        {showMembers && (
                            <motion.aside
                                initial={{ width: 0, opacity: 0 }}
                                animate={{ width: 240, opacity: 1 }}
                                exit={{ width: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="hidden md:block border-l border-white/[0.06] bg-[#141527] overflow-hidden shrink-0"
                            >
                                <div className="w-[240px] h-full overflow-y-auto py-4 px-3 scrollbar-thin">
                                    {/* Online */}
                                    <p className="text-[11px] font-bold text-white/20 uppercase tracking-wider px-1.5 mb-2">
                                        অনলাইন — {onlineUsers.filter(u => u.status === 'online').length}
                                    </p>
                                    {onlineUsers.filter(u => u.status === 'online').map((user) => (
                                        <div key={user.id} className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-white/[0.04] transition-colors cursor-pointer group mb-0.5">
                                            <div className="relative shrink-0">
                                                <div className={`w-8 h-8 rounded-full ${user.color} flex items-center justify-center text-white font-bold text-[10px]`}>
                                                    {user.initials}
                                                </div>
                                                <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 ${statusColor(user.status)} rounded-full border-2 border-[#141527]`} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className={`text-xs font-semibold truncate ${roleColors[user.role]}`}>
                                                    {user.name} {user.badge || ''}
                                                </p>
                                                <p className="text-[10px] text-white/15">{roleLabels[user.role]}</p>
                                            </div>
                                        </div>
                                    ))}

                                    {/* Idle */}
                                    {onlineUsers.filter(u => u.status === 'idle').length > 0 && (
                                        <>
                                            <p className="text-[11px] font-bold text-white/20 uppercase tracking-wider px-1.5 mb-2 mt-4">
                                                নিষ্ক্রিয় — {onlineUsers.filter(u => u.status === 'idle').length}
                                            </p>
                                            {onlineUsers.filter(u => u.status === 'idle').map((user) => (
                                                <div key={user.id} className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-white/[0.04] transition-colors cursor-pointer mb-0.5">
                                                    <div className="relative shrink-0">
                                                        <div className={`w-8 h-8 rounded-full ${user.color} flex items-center justify-center text-white font-bold text-[10px] opacity-60`}>
                                                            {user.initials}
                                                        </div>
                                                        <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 ${statusColor(user.status)} rounded-full border-2 border-[#141527]`} />
                                                    </div>
                                                    <p className="text-xs font-semibold text-white/30 truncate">{user.name}</p>
                                                </div>
                                            ))}
                                        </>
                                    )}

                                    {/* Offline */}
                                    {onlineUsers.filter(u => u.status === 'offline').length > 0 && (
                                        <>
                                            <p className="text-[11px] font-bold text-white/20 uppercase tracking-wider px-1.5 mb-2 mt-4">
                                                অফলাইন — {onlineUsers.filter(u => u.status === 'offline').length}
                                            </p>
                                            {onlineUsers.filter(u => u.status === 'offline').map((user) => (
                                                <div key={user.id} className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-white/[0.04] transition-colors cursor-pointer mb-0.5">
                                                    <div className="relative shrink-0">
                                                        <div className={`w-8 h-8 rounded-full ${user.color} flex items-center justify-center text-white font-bold text-[10px] opacity-30`}>
                                                            {user.initials}
                                                        </div>
                                                        <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 ${statusColor(user.status)} rounded-full border-2 border-[#141527]`} />
                                                    </div>
                                                    <p className="text-xs font-semibold text-white/20 truncate">{user.name}</p>
                                                </div>
                                            ))}
                                        </>
                                    )}
                                </div>
                            </motion.aside>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Context Menu */}
            {contextMenu && (
                <>
                    <div className="fixed inset-0 z-50" onClick={() => setContextMenu(null)} />
                    <div
                        className="fixed z-50 bg-[#1e1f38] border border-white/[0.08] rounded-xl shadow-2xl py-1.5 w-44"
                        style={{ top: contextMenu.y, left: Math.min(contextMenu.x, window.innerWidth - 200) }}
                    >
                        <button
                            onClick={() => startEdit(contextMenu.msg)}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-white/60 hover:bg-white/[0.06] hover:text-white transition-colors cursor-pointer"
                        >
                            <HiOutlinePencilSquare className="w-4 h-4" />
                            সম্পাদনা করো
                        </button>
                        <button
                            onClick={() => { navigator.clipboard.writeText(contextMenu.msg.text); setContextMenu(null); }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-white/60 hover:bg-white/[0.06] hover:text-white transition-colors cursor-pointer"
                        >
                            <HiOutlineBookOpen className="w-4 h-4" />
                            কপি করো
                        </button>
                        <div className="my-1 border-t border-white/[0.06]" />
                        <button
                            onClick={() => deleteMessage(contextMenu.msgId)}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                        >
                            <HiOutlineTrash className="w-4 h-4" />
                            মুছে ফেলো
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
