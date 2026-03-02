import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function GlobalPresence() {
    const locations = [
        { city: "Sydney", role: "Headquarters", delay: 0 },
        { city: "New York", role: "Sales & Strategy", delay: 0.2 },
        { city: "London", role: "Client Success", delay: 0.4 },
        { city: "Bangalore", role: "Engineering Hub", delay: 0.6 },
    ];

    return (
        <section className="relative py-32 bg-[#050816] overflow-hidden border-t border-white/5">

            {/* Abstract Map Background (CSS Dots) */}
            <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                }}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-[#050816] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Global <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Delivery Model</span>
                    </motion.h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Operating across major time zones to ensure continuous delivery, round-the-clock support, and access strictly to top-tier international talent.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {locations.map((loc, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: loc.delay, duration: 0.5 }}
                            className="relative bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md group hover:bg-white/10 transition-colors"
                        >
                            <div className="flex items-center space-x-4 mb-4">
                                <div className="w-12 h-12 bg-indigo-500/20 rounded-full flex items-center justify-center relative">
                                    <div className="absolute inset-0 bg-indigo-500 rounded-full animate-ping opacity-20" />
                                    <MapPin className="text-indigo-400" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">{loc.city}</h3>
                                    <p className="text-indigo-400 text-sm font-medium">{loc.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
