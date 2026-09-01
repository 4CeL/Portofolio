"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiUsers, FiAward, FiCalendar } from "react-icons/fi";

export default function Experience() {
  const [activeTab, setActiveTab] = useState("Organizations");

  const tabs = ["Organizations", "Competitions"];

  const experiences = {
    Organizations: [
      {
        id: 1,
        role: "General Manager of 1st Commision",
        organization: "HIMTI (Himpunan Mahasiswa Teknik Informatika)",
        year: "2025 - 2026",
        description: "- Successfully led a team of 100+ members accross 2 divisions to organize tech events, workshops, and suplementary classes\n\n- Successfully execute commision's program events such as seminar, workshop, supplementary classes, and many more",
        icon: <FiUsers className="text-xl text-orange-500" />,
      },
      {
        id: 2,
        role: "Director & Technical Coordinator of HILET 2025",
        organization: "HIMTI (Himpunan Mahasiswa Teknik Informatika)",
        year: "2025",
        description: "- Managed the organizing committee through all stages of event and was responsible for the on-site direction of the program on the main day.\n\n- Oversee all technical requirements for the program, ensuring all equipment was prepared and ran smoothly during the live event.",
        icon: <FiUsers className="text-xl text-orange-500" />,
      },
      {
        id: 3,
        role: "Director & Event Vice Coordinator of SESVENT 2024",
        organization: "HIMTI (Himpunan Mahasiswa Teknik Informatika)",
        year: "2024",
        description: "- Managed the organizing committee through all stages of event and was responsible for the on-site direction of the program on the main day.\n\n- Assisting the Event Coordinator with the supervision of the event division, ensuring all team tasks were completed on schedule.",
        icon: <FiUsers className="text-xl text-orange-500" />,
      },
      {
        id: 4,
        role: "Director of TECHNO 2024",
        organization: "HIMTI (Himpunan Mahasiswa Teknik Informatika)",
        year: "2024",
        description: "- Leading the entire event and ensuring all aspect ran smoothly and effectively and coordinating multiple divisions, overseeing planning and execution, and resolving real-time challenges during the event",
        icon: <FiUsers className="text-xl text-orange-500" />,
      }
    ],
    Competitions: [
      {
        id: 5,
        role: "Top 40 Finalist",
        organization: "Samsung Innovation Campus",
        year: "2024 - 2025",
        description: "Finalist in the Samsung Innovation Campus challenge, selected from a competitive pool of applicants for advanced AI training and project development.",
        icon: <FiAward className="text-xl text-amber-500" />,
      }
    ]
  };

  return (
    <section id="experience" className="relative overflow-hidden bg-slate-50/20 px-10 py-24 transition-colors duration-300 dark:bg-slate-900/10 border-y border-slate-200/50 dark:border-slate-800/50">
      <div className="relative z-10 mx-auto max-w-screen-xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-extrabold text-slate-950 dark:text-white md:text-5xl">
            My <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500 dark:text-slate-400">
            A track record of my organization and competitive achievements.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="mb-12 flex justify-center gap-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300 md:text-base ${
                activeTab === tab
                  ? "text-white"
                  : "text-slate-600 hover:text-orange-500 dark:text-slate-400 dark:hover:text-orange-400"
              }`}
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="active-tab"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 shadow-md"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="mx-auto max-w-7xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid gap-6 md:grid-cols-2"
            >
              {experiences[activeTab].map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="group relative rounded-3xl border border-slate-100 bg-white/80 p-8 shadow-sm backdrop-blur-md transition hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100/50 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-orange-500/50"
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 dark:bg-orange-500/20">
                    {item.icon}
                  </div>
                  
                  <div className="mb-3 flex items-center gap-2 text-sm font-bold text-orange-500">
                    <FiCalendar />
                    <span className="ml-1">{item.year}</span>
                  </div>
                  
                  <h3 className="mb-2 text-xl font-bold text-slate-800 dark:text-slate-100">
                    {item.role}
                  </h3>
                  <h4 className="mb-4 text-base font-semibold text-slate-500 dark:text-slate-400">
                    {item.organization}
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 whitespace-pre-line">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
