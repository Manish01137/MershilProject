import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
    const testimonials = [
        {
            client: "Sarah Jenkins",
            role: "CTO, FinTrust",
            avatar: "https://i.pravatar.cc/150?u=sarah",
            quote: "Mershil Tech didn't just write code; they transformed our entire deployment architecture. Their dedicated team integrated seamlessly with our in-house engineers.",
        },
        {
            client: "David Chen",
            role: "VP Engineering, HealthSync",
            avatar: "https://i.pravatar.cc/150?u=david",
            quote: "The speed at which they assembled an offshore React team was incredible. High quality code, transparent communication, and absolute professionalism.",
        },
        {
            client: "Elena Rodriguez",
            role: "Product Lead, SaaSify",
            avatar: "https://i.pravatar.cc/150?u=elena",
            quote: "Working with them accelerated our roadmap by 6 months. Best outsourcing decision we've made in five years.",
        }
    ];

    return (
        <section className="relative py-32 bg-[#050816] overflow-hidden">

            <div className="absolute top-0 right-0 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-white"
                    >
                        Trusted By Engineering Leaders
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((test, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15 }}
                            whileHover={{ y: -5 }}
                            className="relative rounded-2xl bg-[#0a0f1f] p-8 border border-white/5 shadow-2xl overflow-hidden group"
                        >
                            <div className="absolute -right-6 -top-6 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Quote size={120} className="text-indigo-400" />
                            </div>

                            <div className="flex text-yellow-500 mb-6">
                                {[...Array(5)].map((_, idx) => <Star key={idx} size={18} fill="currentColor" />)}
                            </div>

                            <p className="text-gray-300 text-lg leading-relaxed mb-8 relative z-10 italic">
                                "{test.quote}"
                            </p>

                            <div className="flex items-center gap-4 mt-auto">
                                <img src={test.avatar} alt={test.client} className="w-12 h-12 rounded-full border border-white/10" />
                                <div>
                                    <h4 className="text-white font-semibold">{test.client}</h4>
                                    <p className="text-indigo-400 text-sm">{test.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
