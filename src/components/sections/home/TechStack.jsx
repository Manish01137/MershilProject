/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

import * as SiIcons from "react-icons/si";

import { VscAzure } from "react-icons/vsc";

export default function TechStack() {

  const techStack = [
    { icon: SiIcons.SiReact, name: "React" },
    { icon: SiIcons.SiNextdotjs, name: "Next.js" },
    { icon: SiIcons.SiNodedotjs, name: "Node.js" },
    { icon: SiIcons.SiAmazonwebservices, name: "AWS" },
    { icon: SiIcons.SiDocker, name: "Docker" },
    { icon: SiIcons.SiMongodb, name: "MongoDB" },
    { icon: SiIcons.SiTypescript, name: "TypeScript" },
    { icon: SiIcons.SiFlutter, name: "Flutter" },
    { icon: VscAzure, name: "Azure" },
    { icon: SiIcons.SiPython, name: "Python" },
  ];

  return (
    <section className="relative py-24 bg-[#050816] overflow-hidden">

      {/* TOP LINE */}
      <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />

      {/* TITLE */}
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="text-3xl md:text-5xl font-bold text-white"
        >
          Technologies We Work With
        </motion.h2>

        <p className="text-gray-400 mt-4">
          Modern tools powering scalable enterprise solutions.
        </p>
      </div>

      {/* MARQUEE */}
      <div className="relative mt-16 overflow-hidden">

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 28,
            ease: "linear",
          }}
          className="flex gap-10 w-max"
        >

          {[...techStack, ...techStack].map((tech, i) => {

            const Icon = tech.icon;

            return (
              <motion.div
                key={i}
                whileHover={{
                  y: -8,
                  scale: 1.08,
                }}
                className="
                group
                flex flex-col
                items-center
                justify-center
                w-32 h-32
                rounded-xl
                border border-white/10
                bg-white/5
                backdrop-blur-lg
                transition
              "
              >

                <Icon
                  size={40}
                  className="
                  text-gray-300
                  group-hover:text-indigo-400
                  transition
                "
                />

                <p className="mt-2 text-sm text-gray-400 group-hover:text-white">
                  {tech.name}
                </p>

              </motion.div>
            );
          })}

        </motion.div>

      </div>

    </section>
  );
}