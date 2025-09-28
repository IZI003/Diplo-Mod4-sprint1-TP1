import { motion } from "framer-motion";


export default function Testimonial({ quote, author }: { quote: string; author: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="p-6 rounded-2xl border bg-slate-50"
            >
            <p className="text-slate-700">“{quote}”</p>
            <footer className="mt-3 text-sm text-slate-500">{author}</footer>
        </motion.div>
    );
}