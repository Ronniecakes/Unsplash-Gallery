    import { useState, useRef, useEffect } from 'react';
    import axios from 'axios';
    import CardImage from './components/CardImage';
    import AppHeader from './app/AppHeader';
    import GalleryLayout from './layouts/GalleryLayout';
    import Header from './app/Header';

    function App() {
    const tags = [
        "Student & School",
        "Technology",
        "Architecture",
        "Nature",
        "Food",
        "Travel",
        "Minimal",
        "Fitness",
    ];




    const API_URL = 'https://api.unsplash.com/search/photos';
    const IMAGES_PER_PAGE = 24;

    const [query, setQuery] = useState('unsplash');
    const [images, setImages] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const [loading, setLoading] = useState(false);

    const inputRef = useRef(null);

    const handleSearch = async () => {
        if (!query) return;
        setLoading(true);

        try {
        const { data } = await axios.get(
            `${API_URL}?query=${query}&page=${currentPage}&per_page=${IMAGES_PER_PAGE}`,
            {
            headers: {
                Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH}`,
            },
            }
        );

        setImages(data.results);
        setTotalResults(data.total);
        } catch (error) {
        console.error(error);
        } finally {
        setLoading(false);
        }
    };
    useEffect(() => {
  handleSearch();
}, [currentPage]);


      useEffect(() => {
    setCurrentPage(1);
    handleSearch();
  }, [query]);

    useEffect(() => {
        inputRef.current?.focus();
        handleSearch();
    }, []);

    return (
        
        <div className="min-h-screen bg-slate-950 text-white px-8 py-10">
        <div className="max-w-5xl mx-auto mb-10">
            
            <Header/>
            <AppHeader />

            <div className="relative mt-6">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-emerald-500/30 via-cyan-500/20 to-emerald-500/30 blur-xl opacity-30" />
            
            <div className="relative rounded-3xl bg-slate-900 p-8 border border-slate-800">
                <p className="text-[11px] text-slate-400 font-sans font-mediums tracking-widest">
            SEARCH
        </p>
            <div className="flex gap-4 mt-4 items-center">
    
    
    <div className="relative flex-1">
    

        <input
        ref={inputRef}
        onChange={(e) => setQuery(e.target.value)}
        value={query}
        className="relative w-full py-2 px-5 rounded-2xl 
            bg-slate-950 text-white placeholder-slate-400
            outline-none border border-slate-800
            focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/40"
        />
    </div>

    <button
        onClick={handleSearch}
        className="px-5 py-2 rounded-2xl 
        bg-emerald-500 text-black font-medium
        hover:bg-emerald-400 transition"
    >
        Search
    </button>
    </div>
            
                <div className="flex flex-wrap gap-2 mt-4">
                {tags.map((tag) => (
                    <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className={`px-4 py-1.5 rounded-full text-xs text-white border transition
                        ${
                        query === tag
                            ? "bg-emerald-500 text-black border-emerald-500"
                            : "border-slate-700 text-slate-400 hover:border-slate-500"
                        }`}
                    >
                    {tag}
                    </button>
                ))}
                </div>
                {totalResults > 0 && (
            <p className="mt-5 text-slate-400 text-xs">
                {totalResults} results found
            </p>
            )}
            </div>
            </div>

        </div>

        <GalleryLayout images={images} loading={loading} setQuery={setQuery}
  currentPage={currentPage}
  setCurrentPage={setCurrentPage}
  totalResults={totalResults}
  imagesPerPage={IMAGES_PER_PAGE}/>
        </div>
    );
    }

    export default App;
        