import { motion, AnimatePresence } from 'framer-motion';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { HiOutlineChevronDown, HiOutlineBookOpen } from 'react-icons/hi2';

export default function SubjectAccordion({ subjects }) {
    return (
        <div className="space-y-3">
            {subjects.map((subject, index) => (
                <motion.div
                    key={subject.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                >
                    <Disclosure>
                        {({ open }) => (
                            <div
                                className={`bg-white rounded-2xl border overflow-hidden transition-all duration-300 ${open
                                        ? 'border-brand-200 shadow-card ring-1 ring-brand-100'
                                        : 'border-slate-100 shadow-sm hover:border-slate-200 hover:shadow-card'
                                    }`}
                            >
                                <DisclosureButton className="w-full flex items-center justify-between gap-3 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer group">
                                    <div className="flex items-center gap-3.5">
                                        <div
                                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${open
                                                    ? 'bg-gradient-cta text-white shadow-sm'
                                                    : 'bg-slate-50 text-slate-400 group-hover:bg-brand-50 group-hover:text-brand-500'
                                                }`}
                                        >
                                            <span className="text-lg">{subject.icon}</span>
                                        </div>
                                        <div>
                                            <h3
                                                className={`font-bold text-sm sm:text-base transition-colors duration-200 ${open ? 'text-brand-600' : 'text-navy-800'
                                                    }`}
                                            >
                                                {subject.name}
                                            </h3>
                                            <p className="text-[11px] text-slate-400 font-medium mt-0.5">
                                                {subject.chapters.length}টি চ্যাপ্টার
                                            </p>
                                        </div>
                                    </div>

                                    <motion.div
                                        animate={{ rotate: open ? 180 : 0 }}
                                        transition={{ duration: 0.3 }}
                                        className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${open ? 'bg-brand-50 text-brand-500' : 'bg-slate-50 text-slate-400'
                                            }`}
                                    >
                                        <HiOutlineChevronDown className="w-4 h-4" />
                                    </motion.div>
                                </DisclosureButton>

                                <AnimatePresence>
                                    {open && (
                                        <DisclosurePanel static>
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                                className="overflow-hidden"
                                            >
                                                <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                                                    <div className="border-t border-slate-100 pt-4">
                                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                                            {subject.chapters.map((chapter, i) => (
                                                                <li
                                                                    key={i}
                                                                    className="flex items-start gap-2.5 py-2 px-3 rounded-xl hover:bg-brand-50/50 transition-colors duration-200 group/item"
                                                                >
                                                                    <span className="w-6 h-6 rounded-lg bg-slate-50 group-hover/item:bg-brand-100 text-[11px] font-bold text-slate-400 group-hover/item:text-brand-600 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                                                                        {i + 1}
                                                                    </span>
                                                                    <span className="text-sm text-slate-600 font-medium">{chapter}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        </DisclosurePanel>
                                    )}
                                </AnimatePresence>
                            </div>
                        )}
                    </Disclosure>
                </motion.div>
            ))}
        </div>
    );
}
