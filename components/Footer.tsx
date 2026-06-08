"use client";

export default function Footer() {
  return (
    <footer className="site-footer mt-12 border-t border-[rgba(212,175,55,0.06)] bg-[linear-gradient(180deg,rgba(11,11,11,0.6),transparent)] py-8 px-[7%]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="text-lg font-semibold arcane-title">Arcana</div>
          <p className="text-sm arcane-sub mt-1">Unlocking the secrets of magic — curated knowledge, preserved.</p>
        </div>

        <nav aria-label="Footer navigation" className="flex gap-6">
          <a href="/about" className="text-sm small-meta hover:underline">About</a>
          <a href="/profile" className="text-sm small-meta hover:underline">Profile</a>
          <a href="/services" className="text-sm small-meta hover:underline">Services</a>
        </nav>

        <div className="text-sm small-meta">© {new Date().getFullYear()} Arcana. All rights reserved.</div>
      </div>
    </footer>
  );
}
