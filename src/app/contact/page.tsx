import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-24 border-x-8 border-neo-black mx-auto max-w-[1600px] bg-neo-bg">
      <Navbar />
      <div className="min-h-screen">
        <ContactSection />
      </div>

      <footer className="bg-neo-black py-16 text-white border-t-8 border-neo-black">
        <div className="mt-16 text-center font-black uppercase text-sm text-gray-400">
          © 2026 AK TECH INC. BRUTALLY DESIGNED.
        </div>
      </footer>
    </main>
  );
}
