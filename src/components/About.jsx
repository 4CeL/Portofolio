"use client";

import { motion } from "framer-motion";
import { FiCode, FiDatabase, FiServer } from "react-icons/fi";

export default function About() {
  const cards = [
    {
      title: "Frontend & UI",
      description: "Crafting beautiful and responsive user interfaces with React and Next.js.",
      icon: <FiCode className="text-3xl text-blue-500" />,
    },
    {
      title: "Backend Systems",
      description: "Building robust RESTful APIs and scalable backend architecture using Python and Flask.",
      icon: <FiServer className="text-3xl text-violet-500" />,
    },
    {
      title: "Database Management",
      description: "Designing efficient database schemas and optimizing queries with MySQL.",
      icon: <FiDatabase className="text-3xl text-pink-500" />,
    },
  ];

  return (
    <section id="about" className="relative bg-slate-50 py-24 px-10">
      <div className="mx-auto max-w-screen-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-extrabold text-slate-950 md:text-5xl">
            About <span className="bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">
            A passionate Computer Science student and Backend Developer dedicated to building impactful software solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <h3 className="text-3xl font-bold text-slate-800">
              Transforming Ideas into <br className="hidden md:block" />
              <span className="text-blue-600">Digital Reality.</span>
            </h3>
            
            <p className="text-lg leading-relaxed text-slate-600">
              I am currently pursuing a degree in Computer Science, where I have developed a strong foundation in software engineering principles, algorithms, and system design. My main focus is on backend development, where I love architecting robust databases and creating seamless API integrations.
            </p>
            
            <p className="text-lg leading-relaxed text-slate-600">
              Beyond coding, I am a continuous learner who stays updated with the latest industry trends. I thrive in collaborative environments and am always eager to tackle complex challenges that push my skills to the next level.
            </p>

            <div className="mt-4 flex gap-8">
              <div>
                <p className="text-4xl font-extrabold text-slate-900">2+</p>
                <p className="mt-1 font-medium text-slate-500">Years of Coding</p>
              </div>
              <div className="w-px bg-slate-200"></div>
              <div>
                <p className="text-4xl font-extrabold text-slate-900">10+</p>
                <p className="mt-1 font-medium text-slate-500">Projects Completed</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Feature Cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`group rounded-3xl bg-white p-8 shadow-sm transition hover:shadow-xl ${
                  index === 2 ? "sm:col-span-2 lg:col-span-1 xl:col-span-2" : ""
                }`}
              >
                <div className="mb-6 inline-flex rounded-2xl bg-slate-50 p-4 transition-colors group-hover:bg-blue-50">
                  {card.icon}
                </div>
                <h4 className="mb-3 text-xl font-bold text-slate-800">{card.title}</h4>
                <p className="text-slate-500 leading-relaxed">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
