/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {

  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  /* ================= SCROLL EFFECT ================= */

  useEffect(() => {
    const handleScroll = () =>
      setScrolled(window.scrollY > 30);

    window.addEventListener("scroll", handleScroll);
    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ================= DATA ================= */

  const services = [
    "Salesforce Solutions",
    "Custom Software",
    "AI & ML Development",
    "IoT Systems",
    "Frontend Development",
    "Backend Development",
    "Mobile Apps",
    "Cloud & DevOps",
  ];

  const talent = [
    "React Developers",
    "Node Developers",
    "Flutter Developers",
    "Java Developers",
    "Staff Augmentation",
    "Dedicated Team",
    "Offshore Development",
  ];

  /* ================= ANIMATION ================= */

  const megaAnim = {
    hidden: { opacity: 0, y: 20, scale: 0.96 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.35 }
    }
  };

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#070B14]/70 backdrop-blur-2xl border-b border-white/10"
          : ""
      }`}
    >

      {/* ================= NAV ================= */}
      <nav className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        {/* LOGO */}
        <motion.h1
          whileHover={{ scale: 1.08 }}
          className="text-2xl font-semibold tracking-wide cursor-pointer"
        >
          Mershil
          <span className="text-indigo-400">Tech</span>
        </motion.h1>

        {/* ================= DESKTOP ================= */}
        <ul className="hidden lg:flex gap-10 items-center text-gray-300">

          {["Home","About","Blog","Careers","Contact"]
          .map(link => (
            <motion.li
              key={link}
              whileHover={{ y: -3 }}
              className="relative cursor-pointer hover:text-white transition"
            >
              {link}
            </motion.li>
          ))}

          {/* SERVICES */}
          <li
            className="relative cursor-pointer"
            onMouseEnter={()=>setActiveMenu("services")}
            onMouseLeave={()=>setActiveMenu(null)}
          >
            Services

            <AnimatePresence>
              {activeMenu==="services" && (
                <motion.div
                  variants={megaAnim}
                  initial="hidden"
                  animate="show"
                  exit="hidden"
                  className="
                  absolute left-1/2 -translate-x-1/2
                  top-full mt-6 w-[760px]
                  bg-[#070B14]/95
                  backdrop-blur-xl
                  border border-white/10
                  rounded-2xl p-10
                  grid grid-cols-2 gap-6
                "
                >
                  {services.map(item=>(
                    <p
                      key={item}
                      className="
                      hover:text-white
                      hover:translate-x-2
                      transition duration-300
                      cursor-pointer
                    ">
                      {item}
                    </p>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </li>

          {/* TALENT */}
          <li
            className="relative cursor-pointer"
            onMouseEnter={()=>setActiveMenu("talent")}
            onMouseLeave={()=>setActiveMenu(null)}
          >
            Talent Solutions

            <AnimatePresence>
              {activeMenu==="talent" && (
                <motion.div
                  variants={megaAnim}
                  initial="hidden"
                  animate="show"
                  exit="hidden"
                  className="
                  absolute left-1/2 -translate-x-1/2
                  top-full mt-6 w-[720px]
                  bg-[#070B14]/95
                  backdrop-blur-xl
                  border border-white/10
                  rounded-2xl p-10
                  grid grid-cols-2 gap-6
                "
                >
                  {talent.map(item=>(
                    <p
                      key={item}
                      className="
                      hover:text-white
                      hover:translate-x-2
                      transition duration-300
                      cursor-pointer
                    ">
                      {item}
                    </p>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </li>

        </ul>

        {/* ================= PREMIUM CTA ================= */}
        <motion.button
          whileHover={{ scale:1.06 }}
          whileTap={{ scale:0.94 }}
          transition={{ type:"spring", stiffness:300 }}
          className="
          relative overflow-hidden
          hidden lg:block
          px-7 py-3
          rounded-xl
          font-medium
          text-white
          bg-gradient-to-r
          from-indigo-500
          via-blue-500
          to-indigo-500
          bg-[length:200%_200%]
          hover:bg-[position:100%_0]
          transition-all duration-500
          shadow-lg
        "
        >

          {/* breathing glow */}
          <motion.span
            animate={{ opacity:[0.3,0.6,0.3] }}
            transition={{ duration:3, repeat:Infinity }}
            className="absolute inset-0 bg-indigo-500/20 blur-2xl rounded-xl"
          />

          {/* sweep shine */}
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
          " />

          <span className="relative z-10">
            Hire Developers
          </span>
        </motion.button>

        {/* ================= MOBILE ICON ================= */}
        <button
          onClick={()=>setMobileOpen(!mobileOpen)}
          className="lg:hidden"
        >
          {mobileOpen ? <X/> : <Menu/>}
        </button>

      </nav>

      {/* ================= MOBILE MENU ================= */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x:"100%" }}
            animate={{ x:0 }}
            exit={{ x:"100%" }}
            transition={{ duration:0.4 }}
            className="
            fixed top-0 right-0
            w-[80%] h-screen
            bg-[#070B14]
            p-8 space-y-6
            lg:hidden
          "
          >
            {[
              "Home",
              "Services",
              "Talent Solutions",
              "About",
              "Blog",
              "Careers",
              "Contact",
            ].map(item=>(
              <p
                key={item}
                className="text-lg border-b border-white/10 pb-3"
              >
                {item}
              </p>
            ))}

            <button className="w-full mt-6 py-3 rounded-xl bg-indigo-500">
              Hire Developers
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.header>
  );
}