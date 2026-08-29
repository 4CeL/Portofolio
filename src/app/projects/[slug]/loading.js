"use client";

import { motion } from "framer-motion";


export default function Loading() {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center ">
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 flex flex-col items-center gap-6 rounded-3xl bg-white/80 p-10 shadow-xl backdrop-blur-md border border-slate-200 dark:border-slate-800 dark:bg-slate-900/80"
      >
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-slate-200 border-t-orange-500 dark:border-slate-700 dark:border-t-orange-500" />
        <p className="text-xl font-bold text-slate-700 dark:text-slate-300">
          Preparing Case Study...
        </p>
      </motion.div>
    </div>
  );
}


