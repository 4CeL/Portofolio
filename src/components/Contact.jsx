"use client";

import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiPhone, FiSend, FiLinkedin } from "react-icons/fi";
import TopographyBackground from "./TopographyBackground";

export default function Contact() {
  const contactInfo = [
    {
      icon: <FiMail className="text-2xl text-orange-500" />,
      title: "Email",
      value: "stefanusmarcellino18@gmail.com",
      link: "mailto:stefanusmarcellino18@gmail.com",
    },
    {
      icon: <FiPhone className="text-2xl text-red-500" />,
      title: "Phone / WhatsApp",
      value: "+62 858 8235 9794",
      link: "https://wa.me/6285882359794",
    },
    {
      icon: <FiLinkedin className="text-2xl text-blue-500" />,
      title: "LinkedIn",
      value: "Stefanus Marcellino",
      link: "https://linkedin.com/in/stefanus-marcellino",
    },
    {
      icon: <FiMapPin className="text-2xl text-amber-500" />,
      title: "Location",
      value: "Tangerang, Indonesia",
      link: "#",
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden bg-white px-10 py-24 transition-colors duration-300 dark:bg-slate-950">
      <TopographyBackground />
      <div className="relative z-10 mx-auto max-w-screen-xl">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-extrabold text-slate-950 dark:text-white md:text-5xl">
            Get In <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500 dark:text-slate-400">
            Have a project in mind, a question, or just want to say hi? Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-16">
          
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6 lg:col-span-2"
          >
            <h3 className="mb-2 text-2xl font-bold text-slate-800 dark:text-slate-100">
              Contact Information
            </h3>
            
            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.link}
                className="group flex items-center gap-5 rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:border-orange-200 hover:bg-white hover:shadow-lg hover:shadow-orange-100/50 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-orange-500/50 dark:hover:bg-slate-800"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm transition-colors group-hover:bg-orange-50 dark:bg-slate-800 dark:group-hover:bg-orange-500/20">
                  {info.icon}
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{info.title}</p>
                  <p className="mt-1 font-semibold text-slate-800 dark:text-slate-200">{info.value}</p>
                </div>
              </a>
            ))}
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/40 sm:p-10 lg:col-span-3 dark:border-slate-800 dark:bg-slate-900/50 dark:shadow-none"
          >
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    placeholder="Stefanus"
                    className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:focus:bg-slate-700"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="stefanus@example.com"
                    className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:focus:bg-slate-700"
                  />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Subject</label>
                <input
                  type="text"
                  id="subject"
                  placeholder="How can I help you?"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:focus:bg-slate-700"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Message</label>
                <textarea
                  id="message"
                  rows="5"
                  placeholder="Write your message here..."
                  className="resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:focus:bg-slate-700"
                ></textarea>
              </div>

              <button
                type="submit"
                className="group mt-2 flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-4 font-bold text-white shadow-lg shadow-orange-500/30 transition hover:bg-orange-700 active:scale-95"
              >
                Send Message
                <FiSend className="transition group-hover:-translate-y-1 group-hover:translate-x-1" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
