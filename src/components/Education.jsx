"use client";

import { motion } from "framer-motion";
import { FiBookOpen, FiAward, FiCalendar } from "react-icons/fi";


const BookAnimation = () => {
  return (
    <div className="flex w-full items-center justify-center p-8 lg:p-12">
      <div 
        className="relative flex h-64 w-full max-w-[320px] rounded-xl shadow-2xl"
        style={{ perspective: "1500px", transformStyle: "preserve-3d" }}
      >
        {/* Left Side (Cover/Static Page) */}
        <div className="relative flex h-full w-1/2 items-center justify-center overflow-hidden rounded-l-xl border border-slate-200 bg-white shadow-inner dark:border-slate-700 dark:bg-slate-800">
          <div className="absolute right-0 h-full w-6 bg-gradient-to-l from-black/10 to-transparent" />
          <FiBookOpen className="text-6xl text-orange-100" />
        </div>

        {/* Right Side (Cover/Static Page) */}
        <div className="relative h-full w-1/2 rounded-r-xl border border-slate-200 bg-white shadow-inner dark:border-slate-700 dark:bg-slate-800">
          <div className="absolute left-0 h-full w-6 bg-gradient-to-r from-black/10 to-transparent" />
        </div>

        {/* Flipping Pages (Start on Right, flip to Left) */}
        {[1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={i}
            className="absolute right-0 top-0 h-full w-1/2 origin-left rounded-r-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800"
            style={{ backfaceVisibility: "hidden" }}
            animate={{ 
              rotateY: [0, -180, -180, 0], 
              zIndex: [10 - i, 20 + i, 20 + i, 10 - i]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          >
             {/* Gradient for depth on the flipping page */}
             <div className="absolute left-0 h-full w-4 bg-gradient-to-r from-black/10 to-transparent opacity-50" />
             
             {/* Decorative lines on the page */}
             <div className="absolute left-6 right-6 top-8 flex flex-col gap-3 opacity-30">
               <div className="h-2 w-full rounded-full bg-slate-300 dark:bg-slate-600"></div>
               <div className="h-2 w-3/4 rounded-full bg-slate-300 dark:bg-slate-600"></div>
               <div className="h-2 w-5/6 rounded-full bg-slate-300 dark:bg-slate-600"></div>
             </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default function Education() {
  const educations = [
    {
      id: 1,
      degree: "High School - Natural Science",
      institution: "SMAK Penabur Harapan Indah",
      year: "2019 - 2022",
      description: [
        "Achieve avarege score 89",
        "Became a member of MPK (Majelis Perwakilan Kelas)"
      ],
      icon: <FiAward className="text-xl text-amber-600" />,
    },
    {
      id: 2,
      degree: "Bachelor of Computer Science",
      institution: "Universitas Bina Nusantara (BINUS)",
      year: "2022 - Present",
      description: [
        "Focusing on database technology, data science and data analytics",
        "Join HIMTI (Himpunan Mahasiswa Teknik Informatika)"
      ],
      icon: <FiBookOpen className="text-xl text-orange-600" />,
    },
  ];

  return (
    <section id="education" className="relative px-10 py-24 bg-slate-50/20 dark:bg-slate-900/10 border-y border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300">
      


      <div className="relative z-10 mx-auto max-w-screen-xl">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center md:mb-24"
        >
          <h2 className="text-4xl font-extrabold text-slate-950 dark:text-white md:text-5xl">
            <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">Education</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">
            
          </p>  
        </motion.div>

        {/* Content Layout: 2 Columns */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          
          {/* Left: Book Animation */}
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="flex justify-center lg:justify-end"
          >
             <BookAnimation />
          </motion.div>

          {/* Right: Vertical Timeline */}
          <div className="relative ml-4 md:ml-8 lg:ml-0">
            {/* Vertical Line */}
            <div className="absolute left-0 top-0 h-full w-1 rounded-full bg-orange-200"></div>

            <div className="flex flex-col gap-10 py-4">
              {educations.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative pl-10"
                >
                  {/* Timeline Dot/Icon */}
                  <div className="absolute -left-[26px] top-6 z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-slate-50 bg-white shadow-lg transition-transform hover:scale-110 dark:border-slate-900 dark:bg-slate-800">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-orange-50 text-orange-500 dark:bg-orange-500/20">
                      {edu.icon}
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="group rounded-3xl border border-slate-100 bg-white/80 p-7 shadow-sm backdrop-blur-md transition hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100/50 dark:border-slate-700 dark:bg-slate-800/80 dark:hover:border-orange-500/50">
                    <div className="mb-3 flex items-center gap-2 text-sm font-bold text-orange-500">
                      <FiCalendar />
                      <span>{edu.year}</span>
                    </div>
                    <h3 className="mb-1 text-xl font-bold text-slate-800 dark:text-slate-100">
                      {edu.degree}
                    </h3>
                    <h4 className="mb-3 text-base font-semibold text-slate-500 dark:text-slate-400">
                      {edu.institution}
                    </h4>
                    <ul className="ml-4 space-y-1 list-outside list-disc text-sm leading-relaxed text-slate-600 dark:text-slate-300 marker:text-orange-400">
                      {edu.description.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
