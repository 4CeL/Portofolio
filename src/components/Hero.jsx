"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowRight, FiGithub, FiLinkedin, FiMail, FiCode } from "react-icons/fi";
import { FaReact, FaPython, FaGitAlt } from "react-icons/fa";
import { SiMysql } from "react-icons/si";


export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-80px)] w-full items-center justify-center overflow-hidden bg-transparent px-10 pb-40 pt-20 transition-colors duration-300"
    >


      <div className="relative z-10 mx-auto w-full max-w-screen-2xl grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        {/* Left Content */}
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="mb-4 text-2xl font-semibold text-slate-900 dark:text-slate-200">
            Hi, I'm
          </p>

          <h1 className="text-6xl font-extrabold leading-tight text-slate-950 dark:text-white md:text-7xl">
            Stefanus
            <span className="block bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
              Marcellino
            </span>
          </h1>

          <p className="mt-5 text-xl font-semibold text-slate-700 dark:text-slate-300">
            Backend Developer Intern & Computer Science Student
          </p>

          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-500 dark:text-slate-400">
            I build efficient backend systems, RESTful APIs, and data-driven
            applications. Passionate about using technology to solve real-world
            problems.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="flex items-center gap-3 rounded-xl bg-orange-600 px-7 py-4 font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-700"
            >
              Let&apos;s Connect
              <FiArrowRight />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-800 shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              View My Work
              <FiArrowRight />
            </motion.a>
          </div>

          <div className="mt-7 flex gap-4">
            <motion.a
              whileHover={{ y: -5 }}
              href="https://github.com/4CeL"
              className="rounded-xl border border-slate-200 bg-white p-4 text-xl text-slate-800 shadow-sm transition hover:text-orange-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-orange-500"
            >
              <FiGithub />
            </motion.a>

            <motion.a
              whileHover={{ y: -5 }}
              href="https://www.linkedin.com/in/stefanus-marcellino/"
              className="rounded-xl border border-slate-200 bg-white p-4 text-xl text-slate-800 shadow-sm transition hover:text-orange-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-orange-500"
            >
              <FiLinkedin />
            </motion.a>

            <motion.a
              whileHover={{ y: -5 }}
              href="mailto:stefanusmarcellino18@gmail.com"
              className="rounded-xl border border-slate-200 bg-white p-4 text-xl text-slate-800 shadow-sm transition hover:text-orange-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-orange-500"
            >
              <FiMail />
            </motion.a>
          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          className="relative hidden min-h-[600px] items-center justify-center lg:flex"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <motion.div
            className="absolute h-[500px] w-[500px] rounded-full bg-gradient-to-br from-orange-400 to-amber-300 opacity-60 blur-[100px] dark:from-orange-600 dark:to-amber-500 dark:opacity-40"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-20 top-24 rounded-2xl border border-slate-200 bg-white/90 p-5 text-4xl text-blue-500 shadow-xl dark:border-slate-700 dark:bg-slate-900/90"
          >
            <FaPython />
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-24 top-20 rounded-2xl border border-slate-200 bg-white/90 p-5 text-4xl text-red-500 shadow-xl dark:border-slate-700 dark:bg-slate-900/90"
          >
            <FaGitAlt />
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-8 top-72 rounded-2xl border border-slate-200 bg-white/90 p-5 text-4xl text-orange-500 shadow-xl dark:border-slate-700 dark:bg-slate-900/90"
          >
            <SiMysql />
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-4 top-72 rounded-2xl border border-slate-200 bg-white/90 p-5 text-4xl text-cyan-500 shadow-xl dark:border-slate-700 dark:bg-slate-900/90"
          >
            <FaReact />
          </motion.div>

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-24 left-28 rounded-2xl border border-slate-200 bg-white/90 p-5 text-4xl text-orange-600 shadow-xl dark:border-slate-700 dark:bg-slate-900/90"
          >
            <FiCode />
          </motion.div>

          <motion.div
            className="relative z-10 flex h-[520px] w-[420px] items-end justify-center overflow-hidden rounded-b-[220px]"
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Image
              src="/Photo.png"
              alt="Stefanus Marcellino"
              width={420}
              height={520}
              className="object-contain"
              priority
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
} 