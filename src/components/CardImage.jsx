export default function CardImage({ image }) {
    return (
        <div className="overflow-hidden rounded-2xl bg-slate-800 group relative">
            <img
                src={image.urls.small}
                alt={image.alt_description}
                className="w-full h-56 object-cover transition-transform duration-300"
            />
            <div className="absolute"></div>
        </div>
    );
}
