"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import { projects } from "@/data/projects";
import Image from "next/image";

export default function Projects() {
  const router = useRouter();
  const [loadingSlug, setLoadingSlug] = useState(null);

  const handleNavigate = (e, slug) => {
    e.preventDefault();
    setLoadingSlug(slug);
    // Add a tiny delay to ensure the modal renders before the thread blocks on navigation
    setTimeout(() => {
      router.push(`/projects/${slug}`);
    }, 50);
  };

  return (
    <section id="projects" className="relative overflow-hidden bg-transparent px-10 py-24 transition-colors duration-300">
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
            Featured <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">
            A selection of my best work in web development, showcasing problem solving and technical skills.
          </p>  
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur-md transition-all hover:-translate-y-2 hover:shadow-xl dark:border-slate-800 dark:bg-slate-950/80">
              {/* Thumbnail Placeholder */}
              <div className="mb-6 flex h-48 w-full items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 overflow-hidden">
                 <Image src={project.thumbnail} alt={project.title} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-1">
                <h3 className="mb-2 text-xl font-bold text-slate-800 dark:text-slate-200 group-hover:text-orange-500 transition-colors">
                  {project.title}
                </h3>
                <p className="mb-4 text-sm text-slate-500 line-clamp-3">
                  {project.overview}
                </p>

                {/* Tech Stack Icons */}
                <div className="mb-6 flex flex-wrap gap-3">
                   {project.stack.map((tech, i) => {
                     const Icon = tech.icon;
                     return (
                       <div key={i} className="flex items-center justify-center text-xl text-slate-400 dark:text-slate-500" title={tech.name}>
                           {typeof Icon === 'string' ? null : <Icon />}
                       </div>
                     );
                   })}
                </div>
              </div>

              <a 
                href={`/projects/${project.slug}`}
                onClick={(e) => handleNavigate(e, project.slug)}
                className="mt-4 flex cursor-pointer items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
              >
                View Case Study <FiArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Loading Modal Overlay */}
      <AnimatePresence>
        {loadingSlug && (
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
                Preparing Case Study...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}