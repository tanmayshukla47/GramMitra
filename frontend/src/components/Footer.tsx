import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
              <span className="text-white font-bold text-xs">ग्रा</span>
            </div>
            <span className="font-bold text-primary">GramMitra</span>
          </div>
          <p className="text-sm text-gray-500">
            An AI Operating System for Progressive Gram Panchayats in Bharat
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="#features" className="hover:text-primary transition">Features</Link>
            <Link href="#agents" className="hover:text-primary transition">Agents</Link>
            <Link href="#regions" className="hover:text-primary transition">Regions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
