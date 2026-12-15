function ProductDetails({ product, onClose, onAddToCart }) {

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">

            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="product-title"
                className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 relative"
            >

                <button
                    onClick={onClose}
                    aria-label="Close product details"
                    className="absolute right-4 top-3 cursor-pointer text-3xl text-[#8b5868]"
                >
                    &times;
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

                    <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-96 object-contain rounded-lg"
                    />

                    <div>

                        <p className="text-sm text-pink-900">
                            {product.category}
                        </p>

                        <h2
                            id="product-title"
                            className="text-3xl font-serif text-pink-900 mt-2"
                        >
                            {product.title}
                        </h2>

                        <p className="text-2xl font-bold text-pink-900 mt-4">
                            ${product.price}
                        </p>

                        <p className="text-gray-600 mt-4">
                            {product.details}
                        </p>

                        <h3 className="text-xl font-serif text-pink-900 mt-6">
                            Product Features
                        </h3>

                        <ul className="list-disc pl-5 text-gray-600 mt-3 space-y-2">

                            {product.features.map((feature, index) => (

                                <li key={index}>
                                    {feature}
                                </li>

                            ))}

                        </ul>

                    </div>

                </div>

                <div className="flex flex-col sm:flex-row gap-3 mt-6">

                    <button
                        onClick={onClose}
                        className="flex-1 cursor-pointer rounded-full border border-[#c58f9e] px-6 py-3 text-[#8b5868] transition hover:bg-[#f7e9ec]"
                    >
                        Close
                    </button>

                    <button
                        onClick={onAddToCart}
                        disabled={!onAddToCart}
                        className="flex-1 cursor-pointer rounded-full bg-[#343034] px-6 py-3 text-white hover:bg-[#8b5868] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        Add to Cart
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ProductDetails;
