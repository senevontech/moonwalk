import Navbar from "../components/Navbar";

export default function UserLayout({ children }) {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Top Navigation */}
      <Navbar />

      {/* Page Content */}
      <main className="flex-1 max-w-[1440px] mx-auto w-full px-4 md:px-6 lg:px-8 py-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-6 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Moon Walk. All rights reserved.
      </footer>
    </div>
  );
}
