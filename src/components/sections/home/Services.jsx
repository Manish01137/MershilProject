import { motion } from "framer-motion";
import { 
  Code2, 
  Cpu, 
  Cloud, 
  Smartphone, 
  PenTool, 
  Users,
  ArrowRight
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Code2,
      title: "Custom Software Development",
      description: "End-to-end software solutions tailored to your specific business needs and scale.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Cpu,
      title: "AI & ML Development",
      description: "Intelligent solutions leveraging machine learning to automate processes and unlock insights.",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      description: "Scalable cloud architecture and automated deployment pipelines for maximum efficiency.",
      color: "from-cyan-500 to-blue-500"
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile experiences that engage users and drive growth.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: PenTool,
      title: "UI/UX Design",
      description: "User-centric design systems that create intuitive and memorable digital experiences.",
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: Users,
      title: "Offshore Teams",
      description: "Dedicated engineering teams that integrate seamlessly with your in-house operations.",
      color: "from-rose-500 to-orange-500"
    }
  ];

  const containerAnimations = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardAnimations = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section className="relative py-32 bg-[#050816]">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Premium Digital Solutions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            We transform visionary ideas into enterprise-grade applications 
            built for scale, security, and exceptional performance.
          </motion.p>
        </div>

        <motion.div 
          variants={containerAnimations}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              variants={cardAnimations}
              whileHover={{ y: -10 }}
              className="group relative p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-indigo-500/50 hover:to-transparent transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/20 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 rounded-2xl" />
              
              <div className="relative h-full bg-[#070B14] p-8 rounded-2xl border border-white/5 overflow-hidden">
                <div className={`w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-gradient-to-br ${service.color} bg-opacity-10 shadow-lg relative z-10`}>
                  <div className="absolute inset-0 bg-white/10 rounded-xl" />
                  <service.icon className="text-white relative z-10" size={28} />
                </div>

                <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-indigo-300 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="flex items-center text-indigo-400 font-medium group/btn cursor-pointer">
                  <span>Explore Service</span>
                  <ArrowRight className="ml-2 w-4 h-4 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
