import Hero from "../components/Hero.jsx";
import AboutStory from "../components/AboutStory.jsx";

import hero from "../assets/about/hero.jpg";
import story from "../assets/about/story.jpg";

function AboutUs() {

    return (

        <main className="bg-pink-50 min-h-screen">

            <Hero
                image={hero}
                subtitle="GET TO KNOW US"
                title="About Us"
                description="Helping you create the wedding of your dreams."
                buttonText="Discover Our Story"
                link="#story"
            />

            <AboutStory image={story} />

            {/* Mission and Vision */}

            <section className="bg-white py-16 px-6">

                <div className="max-w-6xl mx-auto text-center">

                    <p className="text-pink-900 text-lg tracking-widest">
                        WHAT DRIVES US
                    </p>

                    <h2 className="text-4xl font-serif text-pink-900 mt-4">
                        Our Mission & Vision
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-12">

                        <div>

                            <h3 className="text-3xl font-serif text-pink-900">
                                Our Mission
                            </h3>

                            <p className="text-gray-600 text-lg mt-4 leading-relaxed">
                                To make wedding planning easier,
                                more enjoyable and inspiring
                                for every couple.
                            </p>

                        </div>

                        <div>

                            <h3 className="text-3xl font-serif text-pink-900">
                                Our Vision
                            </h3>

                            <p className="text-gray-600 text-lg mt-4 leading-relaxed">
                                To bring every wedding detail
                                together in one beautiful place.
                            </p>

                        </div>

                    </div>

                </div>

            </section>

            {/* why choose us */}
            {/* Why Choose Us */}

<section className="bg-pink-50 py-16 px-6">

    <div className="max-w-7xl mx-auto text-center">

        <p className="text-pink-900 text-lg tracking-widest">
            WHAT MAKES US DIFFERENT
        </p>

        <h2 className="text-4xl font-serif text-pink-900 mt-4">
            Why Choose Us?
        </h2>

        <div className="flex flex-col lg:flex-row gap-10 mt-12">

            <div className="flex-1">
                <h3 className="text-2xl font-serif text-pink-900">
                    Made with Love
                </h3>

                <p className="text-gray-600 text-lg mt-4">
                    Every detail is designed with care and passion.
                </p>
            </div>

            <div className="flex-1">
                <h3 className="text-2xl font-serif text-pink-900">
                    Creative Ideas
                </h3>

                <p className="text-gray-600 text-lg mt-4">
                    Discover beautiful ideas for your special day.
                </p>
            </div>

            <div className="flex-1">
                <h3 className="text-2xl font-serif text-pink-900">
                    Easy Planning
                </h3>

                <p className="text-gray-600 text-lg mt-4">
                    Make your wedding journey simple and enjoyable.
                </p>
            </div>

            <div className="flex-1">
                <h3 className="text-2xl font-serif text-pink-900">
                    All in One Place
                </h3>

                <p className="text-gray-600 text-lg mt-4">
                    Everything you need for your wedding, together.
                </p>
               </div>

             </div>

         </div>

        </section>

        </main>

    );
}

export default AboutUs;