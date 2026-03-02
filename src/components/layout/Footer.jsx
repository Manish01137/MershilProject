/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import {
  Linkedin,
  Twitter,
  Github,
  Mail
} from "lucide-react";

export default function Footer() {

  const container = {
    hidden: { opacity: 0, y: 60 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.15,
        duration: 0.6,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <footer className="relative bg-[#050816] text-gray-300 mt-32">

      {/* TOP GRADIENT LINE */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 py-20"
      >

        {/* ================= CTA SECTION ================= */}
        <motion.div
          variants={item}
          className="
          mb-20
          rounded-3xl
          bg-gradient-to-r
          from-indigo-600/20
          to-blue-600/20
          backdrop-blur-xl
          border border-white/10
          p-10
          flex flex-col lg:flex-row
          items-center justify-between gap-6
        "
        >
          <div>
            <h2 className="text-3xl font-semibold text-white">
              Ready to build your next product?
            </h2>
            <p className="text-gray-400 mt-2">
              Hire world-class developers within 48 hours.
            </p>
          </div>

          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow:
                "0 0 40px rgba(99,102,241,.6)",
            }}
            whileTap={{ scale: 0.95 }}
            className="
            relative overflow-hidden
            px-7 py-3
            rounded-xl
            font-medium
            text-white
            bg-gradient-to-r
            from-indigo-500
            to-blue-500
          "
          >
            <span className="relative z-10">
              Get Started
            </span>

            {/* shine */}
            <span className="
              absolute top-0 left-[-100%]
              w-full h-full
              bg-gradient-to-r
              from-transparent
              via-white/30
              to-transparent
              skew-x-12
              hover:left-[120%]
              transition-all duration-700
            "/>
          </motion.button>
        </motion.div>

        {/* ================= MAIN GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* COMPANY */}
          <motion.div variants={item}>
            <h3 className="text-white text-xl font-semibold mb-4">
              Mershil Tech
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Enterprise software development and offshore
              engineering partner delivering scalable
              digital solutions worldwide.
            </p>
          </motion.div>

          {/* SERVICES */}
          <motion.div variants={item}>
            <h4 className="text-white mb-4 font-medium">
              Services
            </h4>

            <ul className="space-y-3">
              {[
                "Custom Software",
                "AI Development",
                "Cloud & DevOps",
                "Mobile Apps",
                "UI/UX Design",
              ].map((link) => (
                <li
                  key={link}
                  className="
                  hover:text-white
                  hover:translate-x-2
                  transition duration-300
                  cursor-pointer
                "
                >
                  {link}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* HIRE DEVELOPERS */}
          <motion.div variants={item}>
            <h4 className="text-white mb-4 font-medium">
              Hire Developers
            </h4>

            <ul className="space-y-3">
              {[
                "React Developers",
                "Node Developers",
                "Flutter Developers",
                "Java Developers",
                "Offshore Teams",
              ].map((link) => (
                <li
                  key={link}
                  className="
                  hover:text-white
                  hover:translate-x-2
                  transition duration-300
                  cursor-pointer
                "
                >
                  {link}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* CONTACT */}
          <motion.div variants={item}>
            <h4 className="text-white mb-4 font-medium">
              Contact
            </h4>

            <p className="text-gray-400">
              Sydney HQ <br />
              info@mershiltech.com
            </p>

            {/* SOCIALS */}
            <div className="flex gap-4 mt-6">

              {[Linkedin, Twitter, Github, Mail]
                .map((Icon, i) => (
                  <motion.div
                    key={i}
                    whileHover={{
                      scale: 1.2,
                      boxShadow:
                        "0 0 25px rgba(99,102,241,.6)",
                    }}
                    className="
                    p-3 rounded-xl
                    bg-white/5
                    cursor-pointer
                  "
                  >
                    <Icon size={18}/>
                  </motion.div>
              ))}

            </div>

          </motion.div>

        </div>

        {/* ================= BOTTOM ================= */}
        <motion.div
          variants={item}
          className="
          border-t border-white/10
          mt-16 pt-8
          flex flex-col md:flex-row
          justify-between items-center
          text-sm text-gray-500
        "
        >
          <p>
            © {new Date().getFullYear()} Mershil Tech.
            All rights reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-white cursor-pointer">
              Terms
            </span>
          </div>
        </motion.div>

      </motion.div>
    </footer>
  );
}