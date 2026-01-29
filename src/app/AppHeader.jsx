export default function AppHeader() {
  

    return (
        <div className="space-y-8">
       
            <div className="flex flex-col md:flex-row gap-6">
                
                <div className="flex-1 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-8">
                    <p className="text-emerald-400 text-xs tracking-widest mb-3">
                        CURATED SEARCH
                    </p>
                    <h1 className="text-3xl md:text-4xl font-semibold leading-tight">
                        Find the mood. Build the board.
                    </h1>
                    <p className="text-slate-400 mt-4 max-w-xl">
                        Explore premium imagery with a clean, fintech-inspired
                        experience. Search by theme, vibe, or subject and curate
                        the visuals you need.
                    </p>
                </div>

            
                <div className="w-full md:w-64 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-6">
                    <p className="text-xs text-slate-400 mb-4">INSIGHT</p>
                    <p className="text-3xl font-semibold">24</p>
                    <p className="text-slate-400 text-sm">Images per search</p>

                    <div className="mt-6 border-t border-slate-700 pt-4">
                        <p className="text-sm font-medium">Unsplash</p>
                        <p className="text-xs text-slate-400">
                            Trusted provider
                        </p>
                    </div>
                </div>
            </div>

  
            </div>
    );
}
