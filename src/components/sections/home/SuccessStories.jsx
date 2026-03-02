import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function SuccessStories() {
    const projects = [
        {
            client: "FinTrust Global",
            category: "FinTech App",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070",
            description: "A high-frequency trading platform built on Next.js and Go, handling $2B+ in daily volume."
        },
        {
            client: "HealthSync AI",
            category: "Healthcare SaaS",
            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2070",
            description: "HIPAA-compliant predictive analytics dashboard powered by Python ML models and React."
        }
    ];

    return (
        <section className="relative py-32 bg-[#050816]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Featured Work
                        </h2>
                        <p className="text-gray-400 text-lg max-w-xl">
                            Discover how we've helped category-leading companies build robust, scalable digital products.
                        </p>
                    </motion.div>

                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="hidden md:flex items-center text-indigo-400 font-semibold hover:text-white transition-colors group"
                    >
                        View All Projects
                        <ArrowUpRight className="ml-2 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((proj, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2, duration: 0.6 }}
                            className="group relative h-[500px] rounded-3xl overflow-hidden cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 z-10 transition-colors duration-500" />
                            <img
                                src={proj.image}
                                alt={proj.client}
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                            />

                            <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#050816] via-[#050816]/50 to-transparent opacity-90" />

                            <div className="absolute bottom-0 left-0 w-full p-8 z-30 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <span className="text-indigo-400 font-semibold text-sm tracking-wider uppercase mb-3 block">
                                    {proj.category}
                                </span>
                                <h3 className="text-3xl font-bold text-white mb-3 flex items-center">
                                    {proj.client}
                                    <ArrowUpRight className="ml-3 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 delay-100" />
                                </h3>
                                <p className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150 relative -bottom-4 group-hover:bottom-0">
                                    {proj.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
