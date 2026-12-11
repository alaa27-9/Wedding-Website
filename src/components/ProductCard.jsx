function ProductCard({
    image,
    title,
    category,
    description,
    price,
    onViewDetails,
    onAddToCart
}) {

    return (
       <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

            <img
                src={image}
                alt={title}
                className="w-full h-72 object-cover"
            />

            <div className="p-5 flex flex-col flex-1">

                <p className="text-sm text-pink-900">
                    {category}
                </p>

                <h2 className="text-2xl font-serif mt-2">
                    {title}
                </h2>

                <p className="text-gray-600 mt-3">
                    {description}
                </p>

                <p className="text-xl font-semibold text-pink-900 mt-4 mb-4">
                    ${price}
                </p>

                <div className="mt-auto flex flex-col gap-3">

                    <button
                        onClick={onViewDetails}
                        className="border border-pink-900 text-pink-900 rounded-full px-5 py-3 hover:bg-pink-50 cursor-pointer"
                    >
                        View Details
                    </button>

                    <button
                        onClick={onAddToCart}
                        disabled={!onAddToCart}
                        className="bg-pink-900 text-white rounded-full px-5 py-3 hover:bg-pink-800 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        Add to Cart
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ProductCard;