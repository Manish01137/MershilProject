/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { useState } from "react";

export default function Hero() {

  const [hovered, setHovered] = useState(false);

  /* ================= ANIMATION ================= */

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.18 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 60 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: "easeOut" },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#050816]">

      {/* ================= BACKGROUND LIGHT ================= */}

      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 14, repeat: Infinity }}
        className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-600/30 blur-[160px]"
      />

      <motion.div
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 18, repeat: Infinity }}
        className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-blue-500/30 blur-[160px]"
      />

      {/* ================= CONTENT ================= */}

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="
        relative
        max-w-7xl
        mx-auto
        px-6
        py-24
        grid
        lg:grid-cols-2
        gap-14
        items-center
      "
      >

        {/* ================= LEFT ================= */}

        <div className="text-center lg:text-left">

          <motion.h1
            variants={item}
            className="
            text-4xl
            sm:text-5xl
            lg:text-7xl
            font-bold
            leading-tight
          "
          >
            <span className="text-white">
              Build With
            </span>

            <br />

            <span className="
              bg-gradient-to-r
              from-indigo-400
              via-blue-400
              to-indigo-400
              bg-clip-text
              text-transparent
            ">
              Elite Engineering Teams
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="
            mt-6
            text-gray-400
            text-base
            sm:text-lg
            max-w-xl
            mx-auto lg:mx-0
          "
          >
            Accelerate innovation with offshore developers,
            scalable architecture, and enterprise-grade
            digital solutions built for growth.
          </motion.p>

          {/* ================= BUTTONS ================= */}

          <motion.div
            variants={item}
            className="
            flex flex-wrap
            justify-center lg:justify-start
            gap-5
            mt-10
          "
          >

            {/* PRIMARY CTA */}
            <motion.button
              whileHover={{
                scale: 1.07,
                y: -4,
                boxShadow:
                  "0 0 60px rgba(99,102,241,.7)",
              }}
              whileTap={{ scale: 0.95 }}
              className="
              relative overflow-hidden
              px-8 py-4
              rounded-xl
              font-medium
              text-white
              bg-gradient-to-r
              from-indigo-500
              to-blue-500
            "
            >
              Hire Developers

              <span className="
              absolute top-0 left-[-120%]
              w-full h-full
              bg-gradient-to-r
              from-transparent
              via-white/40
              to-transparent
              skew-x-12
              hover:left-[120%]
              transition-all duration-700
              "/>
            </motion.button>

            {/* SECONDARY */}
            <motion.button
              whileHover={{
                scale: 1.05,
                backgroundColor:
                  "rgba(255,255,255,0.08)",
              }}
              className="
              px-8 py-4
              rounded-xl
              border border-white/20
              backdrop-blur-xl
              transition
            "
            >
              View Case Studies
            </motion.button>

          </motion.div>

        </div>

        {/* ================= RIGHT IMAGE ================= */}

        <motion.div
          initial={{ opacity: 0, x: 120 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative"
        >

          {/* glow */}
          <motion.div
            animate={{ opacity: hovered ? 0.8 : 0.35 }}
            className="absolute inset-0 bg-indigo-500/30 blur-3xl rounded-3xl"
          />

          {/* ✅ WORKING PREMIUM HUMAN IMAGE */}
          <motion.img
            animate={{
              y: [0, -18, 0],
              rotateY: hovered ? 6 : 0,
              rotateX: hovered ? -4 : 0,
            }}
            transition={{
              y: { duration: 6, repeat: Infinity },
              rotateX: { duration: 0.4 },
              rotateY: { duration: 0.4 },
            }}
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop"
            alt="Developers working together"
            className="
            relative
            w-full
            rounded-3xl
            border border-white/10
            shadow-[0_40px_120px_rgba(0,0,0,0.7)]
            object-cover
          "
          />

        </motion.div>

      </motion.div>

      {/* ================= SCROLL ================= */}

      <motion.div
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="
        absolute bottom-6
        left-1/2
        -translate-x-1/2
        text-gray-400 text-sm
      "
      >
        Scroll Down ↓
      </motion.div>

    </section>
  );
}