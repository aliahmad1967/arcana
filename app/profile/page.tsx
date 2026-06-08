"use client";

import { useState } from "react";

export default function Profile() {
  const [mage] = useState({
    name: "Archmage Lysandra",
    title: "Keeper of the Codices",
    level: 47,
    membership: "Grand Conclave",
    avatar: "/images/hero-back/premium/portrait-man-holding-candlelight-looking-it.jpg",
  });

  return (
    <div className="min-h-screen py-12 px-[7%] text-[#e5d1b0]">
      <div className="max-w-5xl mx-auto grid grid-cols-1 gap-6 lg:grid-cols-3">
        <aside className="lg:col-span-1 glass-card arcane-border p-6 rounded-xl flex flex-col items-center text-center relative">
          <div className="relative">
            <img src={mage.avatar} alt="avatar" className="h-32 w-32 rounded-full object-cover mb-4 ring-2 ring-[rgba(110,58,255,0.12)]" />
            <div className="absolute -right-2 -top-2 arcane-badge">Lv. {mage.level}</div>
          </div>
          <div className="text-lg font-semibold mt-2">{mage.name}</div>
          <div className="text-sm arcane-sub">{mage.title}</div>
          <div className="mt-3 px-3 py-1 text-xs arcane-badge">{mage.membership}</div>

          <div className="mt-6 w-full flex flex-col gap-3">
            <button className="px-4 py-2 arcane-badge rounded-md">Continue Learning</button>
            <button className="px-4 py-2 border border-[#222] rounded-md">Explore Magic</button>
            <button className="px-4 py-2 text-[#c94f4f] border border-transparent rounded-md">Logout</button>
          </div>
        </aside>

        <main className="lg:col-span-2 space-y-6">
          <section className="glass-card arcane-border p-6 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl arcane-title">Mage Dashboard</h3>
                <p className="arcane-sub mt-1">Saved spells, active studies, and recent discoveries.</p>
              </div>
              <div className="text-sm small-meta">Member: {mage.membership}</div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="p-4 arcane-glass rounded-md text-center">
                <div className="text-lg font-semibold">128</div>
                <div className="text-xs arcane-sub">Saved Spells</div>
              </div>
              <div className="p-4 arcane-glass rounded-md text-center">
                <div className="text-lg font-semibold">6</div>
                <div className="text-xs arcane-sub">Disciplines</div>
              </div>
              <div className="p-4 arcane-glass rounded-md text-center">
                <div className="text-lg font-semibold">42</div>
                <div className="text-xs arcane-sub">Artifacts</div>
              </div>
              <div className="p-4 arcane-glass rounded-md text-center">
                <div className="text-lg font-semibold">73%</div>
                <div className="text-xs arcane-sub">Reading Progress</div>
              </div>
            </div>
          </section>

          <section className="glass-card arcane-border p-6 rounded-xl">
            <h4 className="arcane-title">Activity Timeline</h4>
            <div className="mt-4 space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-[#6e3aff] mt-2" />
                <div>
                  <div className="text-sm text-[#e5d1b0]">Unlocked: "Sigil of Quietus"</div>
                  <div className="text-xs arcane-sub">2 hours ago</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-[#4ba3ff] mt-2" />
                <div>
                  <div className="text-sm text-[#e5d1b0]">Completed Study: Celestial Harmonies</div>
                  <div className="text-xs arcane-sub">3 days ago</div>
                </div>
              </div>
            </div>
          </section>

          <section className="glass-card arcane-border p-6 rounded-xl">
            <h4 className="arcane-title">Settings</h4>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button className="p-3 arcane-glass rounded-md text-left">Account Settings</button>
              <button className="p-3 arcane-glass rounded-md text-left">Appearance</button>
              <button className="p-3 arcane-glass rounded-md text-left">Notifications</button>
              <button className="p-3 arcane-glass rounded-md text-left">Security</button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
