function InspirationDetails({ idea, onClose }) {

    return (
        <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-5"
            onClick={onClose}
        >

            <div
                className="bg-white rounded-2xl shadow-xl w-full max-w-xl max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={idea.title}
            >

                <img
                    src={idea.image}
                    alt={idea.title}
                    className="w-full h-48 md:h-64 object-cover rounded-t-2xl"
                />

                <div className="p-6">

                    <p className="text-pink-900 uppercase text-sm">
                        {idea.category}
                    </p>

                    <h2 className="text-3xl font-serif mt-3">
                        {idea.title}
                    </h2>

                    <p className="text-gray-600 mt-4">
                        {idea.details}
                    </p>

                    <hr className="border-pink-100 my-5" />

                    <h3 className="text-xl font-serif text-pink-900 mb-3">
                        Inspiration Tips
                    </h3>

                    <ul className="list-disc pl-5 space-y-2 text-gray-600">

                        {idea.tips?.map((tip, index) => (

                            <li key={index}>
                                {tip}
                            </li>

                        ))}

                    </ul>

                    <button
                        onClick={onClose}
                        className="mt-6 cursor-pointer rounded-full bg-[#343034] px-6 py-2 text-white transition hover:bg-[#8b5868]"
                    >
                        Close
                    </button>

                </div>

            </div>

        </div>
    );
}

export default InspirationDetails;
