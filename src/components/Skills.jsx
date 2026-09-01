"use client";

import { motion } from "framer-motion";
import { FaReact, FaPython, FaNodeJs, FaDocker, FaDatabase, FaGitAlt } from "react-icons/fa";
import { FiUsers, FiMessageCircle, FiTarget, FiClock, FiCheckCircle } from "react-icons/fi";
import { SiN8N } from "react-icons/si";

const hardSkills = [
  { name: "React", level: 70, icon: <FaReact className="text-2xl text-cyan-400" /> },
  { name: "Next.js", level: 70, icon: <FaReact className="text-2xl text-slate-800 dark:text-slate-200" /> },
  { name: "Python", level: 90, icon: <FaPython className="text-2xl text-blue-500" /> },
  { name: "N8N", level: 80, icon: <SiN8N className="text-2xl text-red-500" /> },
  { name: "MySQL", level: 95, icon: <FaDatabase className="text-2xl text-orange-500" /> },
  { name: "Docker", level: 60, icon: <FaDocker className="text-2xl text-blue-600" /> },
  { name: "Git", level: 90, icon: <FaGitAlt className="text-2xl text-orange-600" /> },
];

const softSkills = [
  { name: "Communication", icon: <FiMessageCircle className="text-3xl text-emerald-500" /> },
  { name: "Teamwork", icon: <FiUsers className="text-3xl text-blue-500" /> },
  { name: "Problem Solving", icon: <FiTarget className="text-3xl text-red-500" /> },
  { name: "Time Management", icon: <FiClock className="text-3xl text-amber-500" /> },
  { name: "Adaptability", icon: <FiCheckCircle className="text-3xl text-indigo-500" /> },
];

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-transparent px-10 py-24 transition-colors duration-300">
      <div className="relative z-10 mx-auto max-w-screen-xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center md:mb-24"
        >
          <h2 className="text-4xl font-extrabold text-slate-950 dark:text-white md:text-5xl">
            My <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">
            A snapshot of the tools, technologies, and interpersonal skills I bring to the table.
          </p>  
        </motion.div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          {/* Hard Skills */}
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.6 }}
          >
             <h3 className="mb-8 text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-3">
               Hard Skills
             </h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {hardSkills.map((skill, index) => (
                 <motion.div
                   key={index}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true, margin: "-50px" }}
                   transition={{ duration: 0.5, delay: index * 0.1 }}
                   className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur-md transition hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100/50 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-orange-500/50"
                 >
                   <div className="flex items-center gap-3">
                     <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
                       {skill.icon}
                     </div>
                     <span className="font-bold text-slate-800 dark:text-slate-100">{skill.name}</span>
                     <span className="ml-auto text-sm font-bold text-orange-600 dark:text-orange-400">{skill.level}%</span>
                   </div>
                   
                   {/* Progress Bar */}
                   <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                     <motion.div
                       className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-600"
                       initial={{ width: 0 }}
                       whileInView={{ width: `${skill.level}%` }}
                       viewport={{ once: true, margin: "-50px" }}
                       transition={{ duration: 1, ease: "easeOut", delay: 0.2 + (index * 0.1) }}
                     />
                   </div>
                 </motion.div>
               ))}
             </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.6, delay: 0.2 }}
          >
             <h3 className="mb-8 text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-3">
               Soft Skills
             </h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {softSkills.map((skill, index) => (
                 <motion.div
                   key={index}
                   initial={{ opacity: 0, scale: 0.9 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   viewport={{ once: true, margin: "-50px" }}
                   transition={{ duration: 0.4, delay: index * 0.1 }}
                   className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur-md transition hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100/50 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-orange-500/50"
                 >
                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
                     {skill.icon}
                   </div>
                   <span className="font-semibold text-slate-700 dark:text-slate-300">{skill.name}</span>
                 </motion.div>
               ))}
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
