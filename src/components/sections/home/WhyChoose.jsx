import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Activity, Globe, Clock, Shield } from "lucide-react";

export default function WhyChoose() {
    const stats = [
        { label: "Projects Delivered", value: "200+", icon: Activity },
        { label: "Client Retention", value: "98%", icon: Shield },
        { label: "Hiring Time", value: "48hr", icon: Clock },
        { label: "Global Reach", value: "24/7", icon: Globe },
    ];

    const features = [
        "Enterprise-grade Security & Compliance",
        "Agile Methodology & Rapid Prototyping",
        "Dedicated Resource Allocation",
        "Transparent Technical Audits",
        "Post-Launch Support & Maintenance"
    ];

    return (
        <section className="relative py-32 bg-[#050816] overflow-hidden">
            {/* Divider */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            Why Forward-Thinking Companies <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Choose Us</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            We go beyond writing code. We become your technical partners,
                            aligning our engineering prowess with your business objectives to
                            deliver solutions that drive real ROI and market dominance.
                        </p>

                        <ul className="space-y-4 mb-10">
                            {features.map((feature, idx) => (
                                <motion.li
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-center text-gray-300 hover:text-white transition-colors p-3 rounded-lg hover:bg-white/5"
                                >
                                    <CheckCircle className="text-indigo-500 mr-4 shrink-0" size={24} />
                                    <span className="font-medium">{feature}</span>
                                </motion.li>
                            ))}
                        </ul>

                        <button className="flex items-center px-8 py-4 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 transition-colors group">
                            Speak with an Expert
                            <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </motion.div>

                    {/* Right Stats Grid */}
                    <div className="grid grid-cols-2 gap-6">
                        {stats.map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15, duration: 0.5 }}
                                className="relative group p-[1px] rounded-2xl bg-gradient-to-br from-white/10 to-transparent hover:from-indigo-500/30 transition-all duration-300"
                            >
                                <div className="absolute inset-0 bg-indigo-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                                <div className="relative h-full bg-[#0a0f1f] p-8 rounded-2xl border border-white/5 flex flex-col items-center justify-center text-center">
                                    <stat.icon className="text-indigo-400 mb-4 group-hover:scale-110 transition-transform" size={32} />
                                    <h3 className="text-4xl font-bold text-white mb-2">{stat.value}</h3>
                                    <p className="text-gray-400 font-medium">{stat.label}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
