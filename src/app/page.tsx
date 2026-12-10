export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-5  bg-zinc-950 px-6 text-center text-zinc-50">
      <p className="font-mono text-xs tracking-[0.3em] text-zinc-400 uppercase ">
        Next.js 16 - React 19
      </p>
      <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
        AI Creator Studio
      </h1>
      <p className="max-w-xl text-lg text-zinc-400">
        One brief in. Research, a script, thumbnails, social posts and a posting
        plan out.
      </p>
      <p className="rounded-full border border-zinc-800 px-4 py-1.5 text-sm text-zinc-300">
        Built from an empty folder
      </p>
    </main>
  );
}
