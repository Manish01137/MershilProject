import { motion } from "framer-motion";
import { DollarSign, HeartPulse, Cloud, ShoppingCart, Truck, Gamepad2 } from "lucide-react";

export default function Industries() {
    const industries = [
        { title: "FinTech", icon: DollarSign, desc: "Secure trading platforms & wallets." },
        { title: "Healthcare", icon: HeartPulse, desc: "HIPAA-compliant medical systems." },
        { title: "SaaS Apps", icon: Cloud, desc: "Scalable multi-tenant architectures." },
        { title: "E-commerce", icon: ShoppingCart, desc: "High-conversion retail experiences." },
        { title: "Logistics", icon: Truck, desc: "Real-time tracking & fleet management." },
        { title: "Gaming", icon: Gamepad2, desc: "High-performance interactive media." }
    ];

    return (
        <section className="relative py-32 bg-[#050816]">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-white"
                    >
                        Industries We Empower
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {industries.map((ind, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="group relative overflow-hidden rounded-2xl bg-[#0a0f1f] border border-white/5 p-8"
                        >
                            {/* Hover Gradient Bg */}
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300">
                                    <ind.icon className="text-indigo-400" size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{ind.title}</h3>
                                <p className="text-gray-400 text-sm">{ind.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
