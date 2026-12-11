import { useEffect, useState } from "react";
import Hero from "../components/Hero.jsx";
import InspirationCard from "../components/InspirationCard.jsx";
import InspirationDetails from "../components/InspirationDetails.jsx";
import Tips from "../components/Tips.jsx";
import SearchFilters from "../components/SearchFilters.jsx";
import useFilter from "../hooks/useFilter.js";
import hero from "../assets/inspiration/hero.jpg";

function Inspiration() {

    const [selectedIdea, setSelectedIdea] = useState(null);
    const [inspirations, setInspirations] = useState([]);
    const [status, setStatus] = useState("loading");

    useEffect(() => {
        const controller = new AbortController();

        async function loadInspirations() {
            try {
                const response = await fetch(import.meta.env.BASE_URL + "inspirations.json", {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error("Could not load inspiration ideas.");
                }

                const ideas = await response.json();
                if (controller.signal.aborted) return;

                setInspirations(ideas.map((idea) => ({
                    ...idea,
                    image: import.meta.env.BASE_URL + idea.image
                })));
                setStatus("loaded");
            } catch {
                if (!controller.signal.aborted) {
                    setStatus("error");
                }
            }
        }

        loadInspirations();
        return () => controller.abort();
    }, []);

    const categories = [
        "All",
        "Decor",
        "Dresses",
        "Themes",
        "Flowers",
        "Cakes",
        "Garden"
    ];

    const tips = [
        {
            title: "Choose Your Wedding Theme",
            description: "Choose a theme that reflects your personality and style."
        },
        {
            title: "Plan Your Budget",
            description: "Set a budget before choosing decorations and other details."
        },
        {
            title: "Focus on Small Details",
            description: "Flowers, lighting and colors can make a big difference."
        }
    ];

    function filterIdeas(idea, category, search) {

        const matchesCategory =
            category === "All" || idea.category === category;

        const searchText = search.toLowerCase();

        const matchesSearch =
            idea.title.toLowerCase().includes(searchText) ||
            idea.category.toLowerCase().includes(searchText) ||
            idea.description.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    }

    const {
        category,
        setCategory,
        search,
        setSearch,
        filteredItems: filteredInspirations
    } = useFilter(inspirations, filterIdeas);

    return (
        <main className="bg-pink-50 min-h-screen">

            {/* Hero */}

            <Hero
                image={hero}
                subtitle="DISCOVER YOUR STYLE"
                title="Wedding Inspiration"
                description="Discover beautiful ideas and create your dream wedding."
                buttonText="Explore Ideas"
                link="#ideas"
            />

            <section id="ideas" className="max-w-7xl mx-auto px-5 py-10">

                <div className="text-center mb-8">

                    <p className="text-pink-900 uppercase">
                        Curated For You
                    </p>

                    <h2 className="text-3xl md:text-4xl font-serif mt-3">
                        Explore Wedding Ideas
                    </h2>

                    <p className="text-gray-600 mt-3">
                        Find inspiration for every detail of your wedding.
                    </p>

                </div>

                {/* Search and Categories */}

                <SearchFilters
                    placeholder="Search inspiration..."
                    search={search}
                    setSearch={setSearch}
                    categories={categories}
                    category={category}
                    setCategory={setCategory}
                />

                {/* Results Count */}

                <p role="status" className="text-gray-600 text-sm mt-5 mb-4">
                    {status === "loading" && "Loading inspiration ideas..."}
                    {status === "error" && "Could not load inspiration ideas. Please refresh and try again."}
                    {status === "loaded" && filteredInspirations.length + " ideas found"}
                </p>

                {/* Inspiration Cards */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                    {status === "loaded" && (filteredInspirations.length > 0 ? (

                        filteredInspirations.map((idea) => (

                            <InspirationCard
                                key={idea.id}
                                title={idea.title}
                                category={idea.category}
                                description={idea.description}
                                image={idea.image}
                                onExplore={() => setSelectedIdea(idea)}
                            />

                        ))

                    ) : (

                        <p className="text-gray-600 text-center col-span-full py-10">
                            No inspiration ideas found.
                        </p>

                    ))}

                </div>

                {/* Idea Details */}

                {selectedIdea && (

                    <InspirationDetails
                        idea={selectedIdea}
                        onClose={() => setSelectedIdea(null)}
                    />

                )}

            </section>

            {/* Wedding Tips */}

            <Tips
                title="Wedding Planning Tips"
                description="Simple tips to make your wedding day unforgettable."
                tips={tips}
            />

        </main>
    );
}

export default Inspiration;