function Tips({ title, description, tips }) {

    return (
        <section className="bg-pink-100 py-12 px-5">

            <div className="text-center">

                <p className="text-pink-900 uppercase">
                    Helpful Advice
                </p>

                <h2 className="text-3xl md:text-4xl font-serif mt-3">
                    {title}
                </h2>

                <p className="text-gray-600 mt-4">
                    {description}
                </p>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto mt-10">

                {tips.map((tip, index) => (

                    <div
                        key={index}
                        className="bg-white rounded-xl p-6 text-center"
                    >

                        <p className="text-3xl font-serif text-pink-900">
                            0{index + 1}
                        </p>

                        <h3 className="text-xl font-serif mt-4">
                            {tip.title}
                        </h3>

                        <p className="text-gray-600 mt-4">
                            {tip.description}
                        </p>

                    </div>

                ))}

            </div>

        </section>
    );
}

export default Tips;