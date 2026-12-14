function InspirationCard({
    title,
    category,
    description,
    image,
    onExplore
}) {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden w-full h-full flex flex-col hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

            <img
                src={image}
                alt={title}
                loading="lazy"
                className="w-full aspect-square object-cover"
            />

            <div className="p-5 flex flex-col flex-1">

                <p className="text-pink-900 text-sm uppercase">
                    {category}
                </p>

                <h2 className="text-xl font-serif mt-2">
                    {title}
                </h2>

                <p className="text-gray-600 text-sm mt-3 mb-5">
                    {description}
                </p>

                <button
                    onClick={onExplore}
                    className="mt-auto cursor-pointer self-start text-[#8b5868] hover:underline"
                >
                    Explore Idea →
                </button>

            </div>

        </div>
    );
}

export default InspirationCard;
