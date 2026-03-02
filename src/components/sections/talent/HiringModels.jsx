import { motion } from "framer-motion";
import { Users, Building2, Code2, ArrowRight } from "lucide-react";

export default function HiringModels() {
    const models = [
        {
            title: "Staff Augmentation",
            desc: "Instantly scale your existing team with top-tier developers who integrate seamlessly into your workflow.",
            icon: Users,
        },
        {
            title: "Dedicated Team",
            desc: "A fully autonomous offshore team managed by seasoned tech leads, dedicated exclusively to your product roadmap.",
            icon: Building2,
            popular: true
        },
        {
            title: "Offshore Dev Center",
            desc: "Setup your own branded remote office in top tech hubs with our legal, HR, and operational infrastructure.",
            icon: Code2,
        }
    ];

    return (
        <section className="relative py-32 bg-[#050816] overflow-hidden">

            {/* Background Particles/Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/15 via-transparent to-transparent opacity-50 blur-3xl" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-white mb-4"
                    >
                        Hire A <span className="text-indigo-400">Dedicated Team</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 text-lg max-w-2xl mx-auto"
                    >
                        Access the top 1% of global engineering talent. We handle vetting, compliance, and retention so you can focus on building.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {models.map((model, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.15 }}
                            whileHover={{ scale: 1.02 }}
                            className={`relative rounded-2xl border ${model.popular ? 'border-indigo-500/50' : 'border-white/10'} bg-[#0a0f1f]/80 backdrop-blur-sm p-8 flex flex-col`}
                        >
                            {model.popular && (
                                <div className="absolute -top-3 right-6 bg-gradient-to-r from-indigo-500 to-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                                    MOST POPULAR
                                </div>
                            )}

                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-transparent flex items-center justify-center mb-6">
                                <model.icon className="text-indigo-400" size={32} />
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-4">{model.title}</h3>
                            <p className="text-gray-400 mb-8 flex-grow leading-relaxed">{model.desc}</p>

                            <button className="flex justify-between items-center w-full px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-colors group">
                                Hire Now
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 group-hover:text-indigo-400 transition-all font-bold" />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
