"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-visible pt-24 sm:pt-28">
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-emerald-50" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary-light/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-saffron/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full py-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary-light animate-pulse" />
              <span className="text-sm text-primary font-medium">🇮🇳 AI Assistant for Gram Panchayat</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 leading-tight">
              <span className="text-gradient">Your Panchayat, Your AI Companion</span>
            </h1>

            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-5">
              Village Facilities, Power of AI
            </h2>

            <p className="text-base sm:text-lg text-gray-600 mb-6 leading-relaxed">
              GramMitra makes your village Panchayat smart — whether it is registering a complaint, 
              needing scheme information, or making a village development plan — all in one place.
            </p>

            <p className="text-sm sm:text-base text-gray-500 mb-8 font-medium italic">
              &ldquo;AI should work according to the village, not the village according to AI.&rdquo;
            </p>

            <div className="flex flex-col sm:flex-row items-start gap-4">
              <Link
                href="/dashboard"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-primary to-primary-light text-white rounded-xl font-semibold text-lg shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-0.5 text-center"
              >
                Dashboard Kholein
              </Link>
              <Link
                href="#demo"
                className="w-full sm:w-auto px-8 py-4 border-2 border-primary/20 text-primary rounded-xl font-semibold text-lg hover:bg-primary/5 transition-all text-center"
              >
                See Demo →
              </Link>
            </div>
          </motion.div>

          {/* Right — Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-lg">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 to-primary-light/10 rounded-3xl blur-2xl" />
              <Image
                src="/gram-mitra-image.png"
                alt="GramMitra — Villagers using AI on mobile for governance"
                width={600}
                height={500}
                className="relative rounded-2xl shadow-2xl w-full h-auto"
                priority
              />
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 px-2"
        >
          {[
            { value: "5+", label: "AI सहायक", sublabel: "Agents" },
            { value: "3", label: "राज्य", sublabel: "States" },
            { value: "हिंदी", label: "भाषा", sublabel: "Language" },
            { value: "🎤", label: "आवाज़ से बात करें", sublabel: "Voice" },
          ].map((stat) => (
            <div key={stat.sublabel} className="p-4 sm:p-5 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-100 shadow-sm">
              <div className="text-xl sm:text-2xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-gray-700 font-medium">{stat.label}</div>
              <div className="text-xs text-gray-400">{stat.sublabel}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
