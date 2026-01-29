import CardImage from "../components/CardImage";
import Collection from "../components/Collection";
import Pagination from "../components/Pagination";

export default function GalleryLayout({ images, loading,setQuery, currentPage, setCurrentPage, totalResults, imagesPerPage,}) {
    return (
        <div className="max-w-6xl mx-auto mt-10">
        <div>
            {loading ? (
                <p className="text-center text-slate-400">Loading images...</p>
            ) : images.length ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mx-16">
                    {images.map((img) => (
                        <CardImage key={img.id} image={img} />
                    ))}
                </div>
            ) : (
                <p className="text-center text-slate-500">No images found</p>
            )}

            <Collection setQuery={setQuery}/>
            
            <div className="rounded-3xl p-8 flex items-center justify-center mx-16">
          <Pagination
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalResults={totalResults}
            imagesPerPage={imagesPerPage}
          />
        </div>
        </div>
        </div>  
    );
}
