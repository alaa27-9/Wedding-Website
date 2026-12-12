function AboutStory({ image }) {

    return (

        <section id="story" className="w-full px-6 md:px-12 py-16">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                <img
                    src={image}
                    alt="Wedding Planning"
                    className="w-full h-96 md:h-[450px] object-cover rounded-lg"
                />

                <div>

                    <p className="text-pink-900 text-lg uppercase tracking-widest">
                        Our Story
                    </p>

                    <h2 className="text-4xl md:text-5xl font-serif text-pink-900 mt-4">
                        Your Dream, Our Inspiration
                    </h2>

                    <p className="text-gray-600 text-lg mt-6 leading-relaxed">
                        We created a space where couples can find inspiration,
                        plan their wedding and discover everything they need
                        for their special day.
                    </p>

                    <p className="text-gray-600 text-lg mt-5 leading-relaxed">
                        We believe wedding planning should be simple,
                        enjoyable and filled with beautiful moments.
                    </p>

                </div>

            </div>

        </section>

    );
}

export default AboutStory;