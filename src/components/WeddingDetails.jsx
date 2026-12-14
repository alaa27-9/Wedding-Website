function WeddingDetails({ wedding, onClose }) {

    return (
        <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >

            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="wedding-story-title"
                className="relative bg-white rounded-xl shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6"
                onClick={(e) => e.stopPropagation()}
            >

                {/* Close Icon */}

                <button
                    onClick={onClose}
                    aria-label="Close wedding story"
                    className="absolute right-3 top-3 h-9 w-9 rounded-full bg-white text-xl text-[#8b5868] shadow-md"
                >
                    ×
                </button>

                {/* Wedding Image */}

                <img
                    src={wedding.image}
                    alt={wedding.title}
                    className="w-full h-64 object-cover rounded-lg"
                />

                {/* Wedding Title */}

                <p className="text-pink-900 mt-5">
                    {wedding.style}
                </p>

                <h2
                    id="wedding-story-title"
                    className="text-3xl font-serif mt-2"
                >
                    {wedding.title}
                </h2>

                <p className="text-gray-600 mt-3">
                    {wedding.description}
                </p>

                {/* Wedding Details */}

                <div className="bg-pink-50 rounded-lg p-5 mt-5 space-y-3">

                    <p>
                        <strong className="text-pink-900">
                            Location:
                        </strong>{" "}
                        {wedding.location}
                    </p>

                    {wedding.venue && (
                        <p>
                            <strong className="text-pink-900">
                                Venue:
                            </strong>{" "}
                            {wedding.venue}
                        </p>
                    )}

                    {wedding.date &&
                        wedding.date !== "Not specified" && (
                            <p>
                                <strong className="text-pink-900">
                                    Date:
                                </strong>{" "}
                                {wedding.date}
                            </p>
                        )}

                    <p>
                        <strong className="text-pink-900">
                            Wedding Style:
                        </strong>{" "}
                        {wedding.style}
                    </p>

                    {wedding.theme && (
                        <p>
                            <strong className="text-pink-900">
                                Wedding Theme:
                            </strong>{" "}
                            {wedding.theme}
                        </p>
                    )}

                </div>

                {/* Wedding Story */}

                <h3 className="text-2xl font-serif text-pink-900 mt-6">
                    Wedding Story
                </h3>

                <p className="text-gray-600 mt-3 leading-relaxed">
                    {wedding.story || wedding.description}
                </p>

                {/* Wedding Highlights */}

                {wedding.highlights?.length > 0 && (

                    <div className="mt-6">

                        <h3 className="text-2xl font-serif text-pink-900">
                            Wedding Highlights
                        </h3>

                        <ul className="list-disc pl-5 mt-3 space-y-2 text-gray-600">

                            {wedding.highlights.map((item, index) => (
                                <li key={index}>
                                    {item}
                                </li>
                            ))}

                        </ul>

                    </div>

                )}

                {/* Close Button */}

                <button
                    onClick={onClose}
                    className="mt-6 block w-full rounded-full bg-[#343034] py-3 text-white transition hover:bg-[#8b5868]"
                >
                    Close
                </button>

            </div>

        </div>
    );
}

export default WeddingDetails;
