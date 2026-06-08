import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="max-w-4xl mx-auto py-20 px-6">
      <section className="arcane-glass arcane-border p-8 rounded-2xl">
        <h1 className="text-3xl arcane-title font-semibold">Contact Arcana</h1>
        <p className="arcane-sub mt-2">Have questions or request a consultation? Send a message and we'll respond as soon as the stars align.</p>

        <form className="mt-6 grid grid-cols-1 gap-4">
          <label className="flex flex-col">
            <span className="text-sm small-meta">Your name</span>
            <input name="name" className="mt-1 p-3 rounded-md bg-black/40 border border-[rgba(212,175,55,0.06)]" placeholder="Morgana Le Fay" />
          </label>

          <label className="flex flex-col">
            <span className="text-sm small-meta">Email</span>
            <input name="email" type="email" className="mt-1 p-3 rounded-md bg-black/40 border border-[rgba(212,175,55,0.06)]" placeholder="name@example.com" />
          </label>

          <label className="flex flex-col">
            <span className="text-sm small-meta">Message</span>
            <textarea name="message" rows={6} className="mt-1 p-3 rounded-md bg-black/40 border border-[rgba(212,175,55,0.06)]" placeholder="Tell us about your quest..." />
          </label>

          <div className="flex items-center gap-3">
            <button type="submit" className="btn-primary">Send Message</button>
            <Link href="/" className="text-sm small-meta hover:underline">Return home</Link>
          </div>
        </form>
      </section>
    </main>
  );
}
