
export default function Header() {
  const profileImage = null;
  const name = "Ron Cachola";

  return (
    <header className="flex items-center justify-between mb-8">
    
      <div className="flex items-center gap-3">
       
        <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-700 bg-slate-800 flex items-center justify-center">
          {profileImage ? (
            <img
              src={profileImage}
              alt={name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-sm font-semibold text-slate-300">
              {name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </span>
          )}
        </div>

        <div className="leading-tight">
          <p className="text-[11px] tracking-widest opacity-50">
            UNSPLASH GALLERY
          </p>
          <p className="text-xs text-slate-400">
            {name}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="px-4 py-1.5 text-xs rounded-full border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white transition">
          Collections
        </button>
      </div>
    </header>
  );
}
