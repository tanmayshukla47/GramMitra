"use client";
import { motion } from "framer-motion";
import { MessageSquare, Mic, Shield, Brain, Zap, Globe } from "lucide-react";

const features = [
  { icon: MessageSquare, title: "हिंदी में बात करें", desc: "Hindi ya Hinglish mein sawaal poochein — AI samjhega aur jawab dega. Bilkul aapki bhasha mein." },
  { icon: Mic, title: "Bolo, Likho Nahi", desc: "Mic button dabao aur Hindi mein bolo — AI sun lega. Likhne ki zaroorat nahi." },
  { icon: Brain, title: "Kaam Karne Wala AI", desc: "Yeh sirf jawab nahi deta — shikayat darj karta hai, yojana suggest karta hai, officials ko notify karta hai." },
  { icon: Shield, title: "Shikayat System", desc: "Paani, sadak, bijli — koi bhi shikayat bolein, AI khud register karke track karega." },
  { icon: Zap, title: "Yojana Sahayata", desc: "Aapke liye kaunsi sarkari yojana sahi hai — AI batayega aur labh dilane mein madad karega." },
  { icon: Globe, title: "Gaon Ke Liye Bana", desc: "Slow internet, chhota phone — sab par chalega. Bade button, simple design." },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Aapki Panchayat Ka <span className="text-gradient">Digital Saathi</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            Har Gram Panchayat ke liye AI ki taakat — simple, Hindi mein, aur bilkul free.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-5 sm:p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/20 transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition">
                <f.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-base text-gray-900 mb-1.5">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
