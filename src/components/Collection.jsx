export default function Collection({ setQuery }) {
  const collections = [
    {
      title: "Calm Study",
      desc: "Focus-friendly desks, books, and soft light.",
      query: "study desk minimal",
      tag: "STUDY DESK MINIMAL",
    },
    {
      title: "Smart Work",
      desc: "Modern tech, product shots, and sleek setups.",
      query: "technology workspace",
      tag: "TECHNOLOGY WORKSPACE",
    },
    {
      title: "Urban Lines",
      desc: "Clean architecture with sharp geometry.",
      query: "modern architecture facade",
      tag: "MODERN ARCHITECTURE FACADE",
    },
    {
      title: "Green Escape",
      desc: "Nature scenes to reset the mood.",
      query: "forest landscape",
      tag: "FOREST LANDSCAPE",
    },
  ];

  return (
    <div className="mt-15 rounded-3xl border border-slate-800 bg-slate-900/40 p-5 mx-16">
      
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs tracking-widest text-slate-400 mb-2">
            COLLECTIONS
          </p>
          <h3 className="text-lg font-semibold">
            Curated starting points
          </h3>
        </div>

        <p className="text-xs text-slate-500">
          Click a card to search instantly.
        </p>
      </div>

    
      <div className="grid md:grid-cols-4 gap-4">
        {collections.map((c) => (
          <button
            key={c.title}
            onClick={() => setQuery(c.query)}
            className="group text-left rounded-2xl border border-slate-900  p-5 bg-slate-800 hover:border-emerald-500/50 transition"
          >
            <h4 className="font-medium group-hover:text-white">
              {c.title}
            </h4>

            <p className="text-xs text-slate-400 mt-1">
              {c.desc}
            </p>

            <p className="text-[10px] tracking-widest text-emerald-400 mt-3 font-medium">
              {c.tag}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
