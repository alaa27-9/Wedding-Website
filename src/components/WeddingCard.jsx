function WeddingCard({
    image,
    title,
    style,
    description,
    location,
    date,
    onReadStory
}) {

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden w-full h-full flex flex-col hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

            <img
                src={image}
                alt={title}
                className="w-full h-56 object-cover"
            />

            <div className="p-5 flex flex-col flex-1">

                <p className="text-sm text-pink-900">
                    {style}
                </p>

                <h2 className="text-2xl font-serif mt-2">
                    {title}
                </h2>

                <p className="text-gray-600 mt-3">
                    {description}
                </p>

                <p className="text-sm mt-4 mb-4">
                    {location} | {date}
                </p>

                <button
                    onClick={onReadStory}
                    className="mt-auto cursor-pointer text-left font-semibold text-[#8b5868] hover:underline"
                >
                    Read Story →
                </button>

            </div>

        </div>
    );
}

export default WeddingCard;
