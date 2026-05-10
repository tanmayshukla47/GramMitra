"use client";
import { motion } from "framer-motion";

export default function VillageScene() {
  return (
    <div className="relative w-full max-w-2xl mx-auto h-[340px] sm:h-[400px]">
      {/* Sky background */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-sky-100 via-sky-50 to-green-50 overflow-hidden">
        {/* Sun */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-6 right-12 w-14 h-14 rounded-full bg-gradient-to-br from-yellow-300 to-orange-300 shadow-lg shadow-yellow-200/50"
        />

        {/* Clouds */}
        <motion.div
          animate={{ x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 left-10"
        >
          <div className="flex">
            <div className="w-12 h-6 bg-white rounded-full" />
            <div className="w-8 h-6 bg-white rounded-full -ml-3" />
            <div className="w-10 h-6 bg-white rounded-full -ml-2" />
          </div>
        </motion.div>
        <motion.div
          animate={{ x: [0, -15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-16 right-28"
        >
          <div className="flex">
            <div className="w-8 h-4 bg-white/80 rounded-full" />
            <div className="w-6 h-4 bg-white/80 rounded-full -ml-2" />
          </div>
        </motion.div>

        {/* Hills */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 600 120" className="w-full" preserveAspectRatio="none">
            <path d="M0,120 Q100,40 200,80 Q300,20 400,70 Q500,40 600,60 L600,120 Z" fill="#86efac" opacity="0.4" />
            <path d="M0,120 Q150,60 250,90 Q350,50 500,80 L600,120 Z" fill="#4ade80" opacity="0.5" />
            <path d="M0,120 Q100,80 200,100 Q400,70 600,95 L600,120 Z" fill="#22c55e" opacity="0.6" />
          </svg>
        </div>

        {/* Village huts */}
        <motion.g
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Hut 1 */}
          <div className="absolute bottom-16 left-8 sm:left-16">
            <div className="w-0 h-0 border-l-[20px] border-r-[20px] border-b-[16px] border-l-transparent border-r-transparent border-b-amber-700" />
            <div className="w-10 h-8 bg-amber-200 border border-amber-300 -mt-0.5" />
          </div>
          {/* Hut 2 */}
          <div className="absolute bottom-20 left-24 sm:left-36">
            <div className="w-0 h-0 border-l-[16px] border-r-[16px] border-b-[12px] border-l-transparent border-r-transparent border-b-amber-800" />
            <div className="w-8 h-6 bg-amber-100 border border-amber-200 -mt-0.5" />
          </div>
        </motion.g>

        {/* Water tap / hand pump - water issue */}
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-12 left-[42%] sm:left-[38%]"
        >
          <div className="relative">
            <div className="w-2 h-10 bg-gray-500 rounded-t" />
            <div className="w-6 h-2 bg-gray-600 rounded -ml-2" />
            {/* Water drops */}
            <motion.div
              animate={{ y: [0, 8], opacity: [1, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="absolute -bottom-2 left-0 w-1.5 h-1.5 bg-blue-400 rounded-full"
            />
            <motion.div
              animate={{ y: [0, 8], opacity: [1, 0] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
              className="absolute -bottom-2 left-2 w-1 h-1 bg-blue-300 rounded-full"
            />
          </div>
          <div className="text-[8px] text-blue-600 font-bold mt-1 bg-blue-50 px-1 rounded">💧 पानी</div>
        </motion.div>

        {/* School building - education */}
        <motion.div
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-14 right-8 sm:right-20"
        >
          <div className="relative">
            <div className="w-16 h-10 bg-white border-2 border-gray-300 rounded-t-sm">
              <div className="flex justify-center gap-1 pt-1">
                <div className="w-3 h-4 bg-sky-200 border border-sky-300" />
                <div className="w-3 h-4 bg-sky-200 border border-sky-300" />
                <div className="w-3 h-4 bg-sky-200 border border-sky-300" />
              </div>
            </div>
            <div className="w-16 h-1.5 bg-gray-400" />
            {/* Flag */}
            <motion.div
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-5 left-7 origin-bottom"
            >
              <div className="w-0.5 h-5 bg-gray-600" />
              <div className="absolute top-0 left-0.5 w-4 h-2.5 bg-gradient-to-b from-saffron via-white to-green-600" />
            </motion.div>
          </div>
          <div className="text-[8px] text-purple-600 font-bold mt-0.5 bg-purple-50 px-1 rounded text-center">📚 शिक्षा</div>
        </motion.div>

        {/* Person 1 - Woman with phone */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-[28%]"
        >
          <div className="relative">
            {/* Head */}
            <div className="w-5 h-5 bg-amber-200 rounded-full mx-auto border border-amber-300" />
            {/* Dupatta */}
            <div className="w-7 h-2 bg-red-400 rounded-full mx-auto -mt-1" />
            {/* Body */}
            <div className="w-5 h-8 bg-green-500 rounded-t-sm mx-auto" />
            {/* Phone in hand */}
            <motion.div
              animate={{ rotate: [-5, 5, -5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute top-5 -right-3"
            >
              <div className="w-2.5 h-4 bg-gray-800 rounded-sm border border-gray-600">
                <div className="w-1.5 h-2.5 bg-blue-300 rounded-sm m-0.5 mt-0.5" />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Person 2 - Man with phone */}
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-10 right-[30%]"
        >
          <div className="relative">
            {/* Head with pagdi */}
            <div className="w-5 h-5 bg-amber-300 rounded-full mx-auto border border-amber-400" />
            <div className="w-6 h-2 bg-white rounded-full mx-auto -mt-3 border border-gray-200" />
            {/* Body */}
            <div className="w-5 h-8 bg-white rounded-t-sm mx-auto border border-gray-200 mt-1" />
            {/* Phone */}
            <motion.div
              animate={{ rotate: [5, -5, 5] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="absolute top-6 -left-3"
            >
              <div className="w-2.5 h-4 bg-gray-800 rounded-sm border border-gray-600">
                <div className="w-1.5 h-2.5 bg-green-300 rounded-sm m-0.5 mt-0.5" />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Person 3 - Youth with phone near school */}
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-10 right-[15%] sm:right-[22%]"
        >
          <div className="relative">
            <div className="w-4 h-4 bg-amber-200 rounded-full mx-auto" />
            <div className="w-4 h-7 bg-blue-500 rounded-t-sm mx-auto" />
            <motion.div
              animate={{ rotate: [-3, 3, -3] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="absolute top-4 -right-2.5"
            >
              <div className="w-2 h-3.5 bg-gray-800 rounded-sm">
                <div className="w-1.5 h-2 bg-yellow-200 rounded-sm m-0.5" />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Chat bubbles floating */}
        <motion.div
          animate={{ y: [0, -8, 0], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[35%] left-[22%] bg-white rounded-lg px-2 py-1 shadow-md border border-gray-100"
        >
          <span className="text-[9px] text-gray-700">💧 पानी की शिकायत</span>
        </motion.div>

        <motion.div
          animate={{ y: [0, -6, 0], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[30%] right-[18%] bg-white rounded-lg px-2 py-1 shadow-md border border-gray-100"
        >
          <span className="text-[9px] text-gray-700">📚 School ki problem</span>
        </motion.div>

        <motion.div
          animate={{ y: [0, -7, 0], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[42%] left-[45%] bg-green-50 rounded-lg px-2 py-1 shadow-md border border-green-200"
        >
          <span className="text-[9px] text-green-700">✅ Shikayat darj!</span>
        </motion.div>

        {/* Road */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-amber-100 to-transparent" />
        <div className="absolute bottom-2 left-[20%] right-[20%] h-1.5 bg-gray-400/40 rounded-full" />
      </div>
    </div>
  );
}
