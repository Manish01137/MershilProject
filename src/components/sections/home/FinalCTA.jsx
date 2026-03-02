import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
    return (
        <section className="relative py-32 bg-[#050816] overflow-hidden border-t border-white/5">

            {/* Background Orbs */}
            <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 left-0 w-[600px] h-[600px] bg-indigo-600/20 blur-[150px] rounded-full"
            />
            <motion.div
                animate={{ scale: [1, 1.5, 1], rotate: [0, -90, 0] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/20 blur-[150px] rounded-full"
            />

            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="bg-gradient-to-br from-white/10 to-transparent p-[1px] rounded-[3rem]"
                >
                    <div className="bg-[#0a0f1f]/80 backdrop-blur-2xl rounded-[3rem] px-8 py-20 lg:py-28 text-center flex flex-col items-center">

                        <motion.h2
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                        >
                            Start Building With <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-500">
                                The Best Engines
                            </span>
                        </motion.h2>

                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto"
                        >
                            Don't let technical debt slow you down. Partner with world-class engineers today and launch your product in record time.
                        </motion.p>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="group relative px-10 py-5 bg-white text-black font-semibold text-lg rounded-full overflow-hidden flex items-center justify-center min-w-[240px]"
                        >
                            <span className="relative z-10 flex items-center">
                                Schedule Discovery Call
                                <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
                            </span>
                            <div className="absolute inset-0 z-0 bg-gradient-to-r from-indigo-200 via-white to-blue-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </motion.button>

                        <p className="mt-6 text-sm text-gray-500 font-medium tracking-wide pb-4">
                            NO OBLIGATION • DISCUSS IN 24H • SECURE NDA
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
