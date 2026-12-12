import Hero from "../components/Hero.jsx";
import AboutStory from "../components/AboutStory.jsx";
import OurTeam from "../components/OurTeam.jsx";

import hero from "../assets/about/hero.jpg";
import story from "../assets/about/story.jpg";
import promise from "../assets/about/promise.jpg";

function AboutUs() {

    const features = [
        {
            id: 1,
            title: "Made with Love",
            description: "Every detail is designed with care and passion."
        },
        {
            id: 2,
            title: "Creative Ideas",
            description: "Discover beautiful ideas for your special day."
        },
        {
            id: 3,
            title: "Easy Planning",
            description: "Make your wedding journey simple and enjoyable."
        },
        {
            id: 4,
            title: "All in One Place",
            description: "Everything you need for your wedding, together."
        }
    ];

    return (

        <main className="bg-pink-50 min-h-screen">

            {/* Hero */}

            <Hero
                image={hero}
                subtitle="GET TO KNOW US"
                title="About Us"
                description="Helping you create the wedding of your dreams."
                buttonText="Discover Our Story"
                link="#story"
            />

            {/* Our Story */}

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

                        {features.map((feature) => (

                            <div key={feature.id} className="flex-1">

                                <h3 className="text-2xl font-serif text-pink-900">
                                    {feature.title}
                                </h3>

                                <p className="text-gray-600 text-lg mt-4">
                                    {feature.description}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* Our Promise */}

            <section className="bg-white px-6 md:px-12 py-16">

                <div className="flex flex-col md:flex-row gap-12 items-center">

                    <div className="flex-1">

                        <p className="text-pink-900 text-lg uppercase tracking-widest">
                            Our Promise
                        </p>

                        <h2 className="text-4xl md:text-5xl font-serif text-pink-900 mt-4">
                            Your Happiness, Our Inspiration
                        </h2>

                        <p className="text-gray-600 text-xl mt-6 leading-relaxed">
                            We believe that every love story deserves a beautiful
                            celebration that reflects the dreams and personality
                            of each couple.
                        </p>

                        <p className="text-gray-600 text-xl mt-5 leading-relaxed">
                            Our goal is to make your wedding planning journey
                            easier by bringing creative ideas, beautiful details
                            and helpful inspiration together in one place.
                        </p>

                        <p className="text-pink-900 text-lg mt-5 font-serif">
                            Because every love story deserves a memorable beginning.
                        </p>

                    </div>

                    <div className="flex-1 w-full">

                        <img
                            src={promise}
                            alt="Wedding Couple"
                            className="w-full h-[300px] md:h-[380px] object-cover rounded-lg"
                        />

                    </div>

                </div>

            </section>

            {/* Meet Our Team */}

            <OurTeam />

        </main>

    );
}

export default AboutUs;