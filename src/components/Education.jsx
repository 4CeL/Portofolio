"use client";

import { motion } from "framer-motion";
import { FiBookOpen, FiAward, FiCalendar } from "react-icons/fi";


const BookAnimation = () => {
  return (
    <div className="flex w-full items-center justify-center p-8 lg:p-12">
      {/* 3D Container with hover floating */}
      <motion.div 
        className="relative flex h-64 w-full max-w-[340px] items-center justify-center"
        style={{ perspective: "1500px" }}
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Book Object with 3D Rotation */}
        <motion.div 
          className="relative flex h-full w-full"
          initial={{ rotateX: 30, rotateY: -25, rotateZ: 0 }}
          whileHover={{ rotateX: 45, rotateY: -15, rotateZ: 5 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Shadow underneath */}
          <div className="absolute -bottom-10 left-1/2 h-16 w-[110%] -translate-x-1/2 rounded-[50%] bg-black/20 blur-2xl dark:bg-black/50" 
               style={{ transform: "translateZ(-60px) rotateX(10deg)" }} />

          {/* Book Spine (Center Binding) */}
          <div className="absolute left-1/2 top-0 h-full w-12 -translate-x-1/2 rounded-sm bg-slate-800 shadow-inner dark:bg-slate-300" 
               style={{ transform: "translateZ(-8px)" }} />

          {/* Back Cover (Left) */}
          <div className="absolute left-[-2%] top-[-4%] h-[108%] w-[52%] origin-right rounded-l-xl border border-slate-900 bg-slate-800 shadow-md dark:border-slate-400 dark:bg-slate-300"
               style={{ transform: "translateZ(-10px)" }} />

          {/* Back Cover (Right) */}
          <div className="absolute right-[-2%] top-[-4%] h-[108%] w-[52%] origin-left rounded-r-xl border border-slate-900 bg-slate-800 shadow-md dark:border-slate-400 dark:bg-slate-300"
               style={{ transform: "translateZ(-10px)" }} />

          {/* Left Static Pages (Thickness Illusion) */}
          {Array.from({ length: 4 }).map((_, i) => (
             <div key={`left-page-${i}`} className="absolute left-0 top-0 h-full w-1/2 rounded-l-md border border-slate-700 bg-slate-950 dark:border-slate-300 dark:bg-white"
                  style={{ transform: `translateZ(${-6 + i * 1.5}px)` }} />
          ))}

          {/* Right Static Pages (Thickness Illusion) */}
          {Array.from({ length: 4 }).map((_, i) => (
             <div key={`right-page-${i}`} className="absolute right-0 top-0 h-full w-1/2 rounded-r-md border border-slate-700 bg-slate-950 dark:border-slate-300 dark:bg-white"
                  style={{ transform: `translateZ(${-6 + i * 1.5}px)` }} />
          ))}

          {/* Top Left Page */}
          <div className="absolute left-0 top-0 flex h-full w-1/2 items-center justify-center overflow-hidden rounded-l-md bg-slate-900 shadow-inner dark:bg-slate-100"
               style={{ transform: "translateZ(0px)" }}>
            <div className="absolute right-0 h-full w-8 bg-gradient-to-l from-black/50 to-transparent" />
            
            {/* Decorative content on the left page */}
            <div className="flex w-3/4 flex-col gap-4 opacity-40">
              <div className="h-4 w-full rounded bg-slate-300 dark:bg-slate-800"></div>
              <div className="h-3 w-5/6 rounded bg-slate-400"></div>
              <div className="h-3 w-4/6 rounded bg-slate-400"></div>
              <div className="mt-4 flex gap-3">
                 <div className="h-12 w-12 rounded bg-slate-400"></div>
                 <div className="flex flex-1 flex-col gap-2">
                    <div className="h-2 w-full rounded bg-slate-400"></div>
                    <div className="h-2 w-full rounded bg-slate-400"></div>
                    <div className="h-2 w-3/4 rounded bg-slate-400"></div>
                 </div>
              </div>
            </div>
          </div>

          {/* Top Right Page */}
          <div className="absolute right-0 top-0 flex h-full w-1/2 items-center justify-center rounded-r-md bg-slate-900 shadow-inner dark:bg-slate-100"
               style={{ transform: "translateZ(0px)" }}>
            <div className="absolute left-0 h-full w-8 bg-gradient-to-r from-black/50 to-transparent" />
            <FiBookOpen className="text-8xl text-slate-500 opacity-80 dark:text-slate-400" />
          </div>

          {/* Flipping Pages */}
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="absolute right-0 top-0 h-full w-1/2 origin-left rounded-r-md border-l border-black/10"
              style={{ transformStyle: "preserve-3d" }}
              animate={{ 
                rotateY: [0, -180, -180, 0], 
                translateZ: [0, 8, 8, 0],
                zIndex: [10 - i, 20 + i, 20 + i, 10 - i]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.4,
              }}
            >
               {/* Front Side of Flipping Page */}
               <div className="absolute inset-0 rounded-r-md bg-slate-900 shadow-sm dark:bg-white" style={{ backfaceVisibility: "hidden" }}>
                  <div className="absolute left-0 h-full w-6 bg-gradient-to-r from-black/40 to-transparent opacity-50" />
                  <div className="absolute left-6 right-6 top-8 flex flex-col gap-3 opacity-30">
                     <div className="h-2 w-full rounded-full bg-slate-300 dark:bg-slate-500"></div>
                     <div className="h-2 w-3/4 rounded-full bg-slate-300 dark:bg-slate-500"></div>
                     <div className="h-2 w-5/6 rounded-full bg-slate-300 dark:bg-slate-500"></div>
                  </div>
               </div>

               {/* Back Side of Flipping Page */}
               <div className="absolute inset-0 rounded-l-md bg-slate-800 shadow-sm dark:bg-slate-50" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                  <div className="absolute right-0 h-full w-6 bg-gradient-to-l from-black/40 to-transparent opacity-50" />
                  <div className="absolute left-6 right-6 top-8 flex flex-col gap-3 opacity-30">
                     <div className="h-3 w-3/4 rounded-full bg-slate-300 dark:bg-slate-800"></div>
                     <div className="h-2 w-full rounded-full bg-slate-300 dark:bg-slate-500"></div>
                     <div className="h-2 w-1/2 rounded-full bg-slate-300 dark:bg-slate-500"></div>
                  </div>
               </div>
            </motion.div>
          ))}
          
        </motion.div>
      </motion.div>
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
        "Committee of HIMTI (Himpunan Mahasiswa Teknik Informatika)"
      ],
      icon: <FiBookOpen className="text-xl text-orange-600" />,
    },
  ];

  return (
    <section id="education" className="relative overflow-hidden bg-slate-50/20 px-10 py-24 transition-colors duration-300 dark:bg-slate-900/10 border-y border-slate-200/50 dark:border-slate-800/50">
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
            My <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">Education</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">
            Track record of my academic journey and achievements.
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

