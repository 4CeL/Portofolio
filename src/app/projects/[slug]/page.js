"use client";

import { use, useState } from "react";
import { notFound, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowLeft, FiGithub, FiExternalLink, FiCheckCircle } from "react-icons/fi";
import { projects } from "@/data/projects";

export default function ProjectDetail({ params }) {
  const resolvedParams = use(params);
  const { slug } = resolvedParams;
  const router = useRouter();
  const [isNavigatingBack, setIsNavigatingBack] = useState(false);
  
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return notFound();
  }

  const handleNavigateBack = (e) => {
    e.preventDefault();
    setIsNavigatingBack(true);
    setTimeout(() => {
      router.push("/#projects");
    }, 50);
  };

  return (
    <main className="relative min-h-screen w-full ">
      <div className="relative z-10 mx-auto max-w-screen-lg px-6 py-12 lg:px-10 lg:py-20">
        
        {/* Back to Projects Button */}
        <a 
          href="/#projects"
          onClick={handleNavigateBack}
          className="mb-10 inline-flex cursor-pointer items-center gap-2 rounded-full bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-md transition-all hover:-translate-y-1 hover:shadow-md dark:bg-slate-900/80 dark:text-slate-300"
        >
          <FiArrowLeft /> Back to Projects
        </a>

        {/* Project Hero */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h1 className="mb-4 text-4xl font-extrabold text-slate-950 dark:text-white md:text-6xl">
            {project.title}
          </h1>
          <p className="mb-10 text-xl font-medium text-orange-600 dark:text-orange-500 md:text-2xl">
            {project.subtitle}
          </p>

          <div className="flex h-64 w-full items-center justify-center rounded-3xl bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-900 md:h-96 shadow-xl overflow-hidden relative">
             <span className="text-6xl font-bold text-slate-400 dark:text-slate-700 opacity-30">{project.title}</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          
          <div className="flex flex-col gap-12 lg:col-span-2">
            
            {/* Overview */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80"
            >
              <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">Project Overview</h2>
              <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                {project.overview}
              </p>
            </motion.section>

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, margin: "-50px" }}
                 className="rounded-3|e border border-slate-200 bg-red-50/50 p-8 dark:border-slate-800 dark:bg-red-950/10"
               >
                 <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">The Problem</h2>
                 <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                   {project.problem}
                 </p>
               </motion.div>

               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, margin: "-50px" }}
                 className="rounded-3|e border border-slate-200 bg-emerald-50/50 p-8 dark:border-slate-800 dark:bg-emerald-950/10"
               >
                 <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">The Solution</h2>
                 <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                   {project.solution}
                 </p>
               </motion.div>
            </div>

            {/* How It Works */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="rounded-3|e border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80"
            >
              <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">How It Works</h2>
              <div className="flex flex-col gap-6">
                {project.howItWorks.map((step) => (
                  <div key={step.step} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-500 font-bold">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">{step.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400 mt-1">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Screenshots Showcase (Dummy) */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80"
            >
              <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">Feature Showcase</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="h-40 rounded-xl bg-slate-200 dark:bg-slate-800"></div>
                 <div className="h-40 rounded-xl bg-slate-200 dark:bg-slate-800"></div>
              </div>
            </motion.section>

          </div>

          <div className="flex flex-col gap-8">
             
             {/* Key Features */}
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80"
             >
               <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">Key Features</h2>
               <ul className="flex flex-col gap-3">
                 {project.features.map((feature, i) => (
                   <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
                     <FiCheckCircle className="mt-1 shrink-0 text-orange-500" />
                     <span>{feature}</span>
                   </li>
                 ))}
               </ul>
             </motion.div>

             {/* Tech Stack */}
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80"
             >
               <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">Tech Stack</h2>
               <div className="flex flex-wrap gap-4">
                 {project.stack.map((tech, i) => {
                   const Icon = tech.icon;
                   return (
                     <div key={i} className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                       {typeof Icon === 'string' ? null : <Icon className="text-lg" />} {tech.name}
                     </div>
                   );
                 })}
               </div>
             </motion.div>

             {/* My Contribution */}
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80"
             >
               <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">My Contribution</h2>
               <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                 {project.contribution}
               </p>
             </motion.div>

             {/* Technical Challenges */}
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="rounded-3|e border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80"
             >
               <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">Technical Challenges</h2>
               <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                 {project.challenges}
               </p>
             </motion.div>

             {/* Project Links */}
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, }}
               className="rounded-3|e border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80"
             >
               <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">Project Links</h2>
               <div className="flex flex-col gap-3">
                 <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
                   <span className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300"><FiGithub /> Source Code</span>
                   <FiExternalLink className="text-slate-400" />
                 </a>
                 <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl bg-orange-600 p-4 transition-colors hover:bg-orange-700">
                   <span className="flex items-center gap-2 font-medium text-white"><FiExternalLink /> Live Demo</span>
                 </a>
               </div>
             </motion.div>

          </div>
        </div>

        {/* Bottom Back Button */}
        <div className="mt-16 flex justify-center">
          <a 
            href="/#projects"
            onClick={handleNavigateBack}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-6 py-3 font-bold text-slate-700 shadow-sm backdrop-blur-md transition-all hover:bg-slate-50 hover:text-orange-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:text-orange-500"
          >
            <FiArrowLeft /> Back to Projects
          </a>
        </div>

      </div>

      {/* Loading Modal Overlay */}
      <AnimatePresence>
        {isNavigatingBack && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center gap-6 rounded-3xl border border-slate-200 bg-white/90 p-10 shadow-2xl backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90"
            >
              <div className="h-16 w-16 animate-spin rounded-full border-4 border-slate-200 border-t-orange-500 dark:border-slate-700 dark:border-t-orange-500" />
              <p className="text-xl font-bold text-slate-700 dark:text-slate-300">
                Returning to Projects...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}

