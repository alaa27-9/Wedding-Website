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
                        className="cursor-pointer rounded-full border border-[#c58f9e] px-5 py-3 text-[#8b5868] transition hover:bg-[#f7e9ec]"
                    >
                        View Details
                    </button>

                    <button
                        onClick={onAddToCart}
                        disabled={!onAddToCart}
                        className="cursor-pointer rounded-full bg-[#343034] px-5 py-3 text-white transition hover:bg-[#8b5868] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        Add to Cart
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ProductCard;
