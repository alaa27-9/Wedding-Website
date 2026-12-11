import { useState } from "react";
import Hero from "../components/Hero.jsx";
import WeddingCard from "../components/WeddingCard.jsx";
import WeddingDetails from "../components/WeddingDetails.jsx";
import Tips from "../components/Tips.jsx";
import SearchFilters from "../components/SearchFilters.jsx";

import useCollection from "../hooks/useCollection.js";
import useFilter from "../hooks/useFilter.js";
import hero from "../assets/weddings/hero.jpg";

function RealWeddings() {

    const [selectedWedding, setSelectedWedding] = useState(null);
    const { items: weddings, status } = useCollection("weddings.json");

    const categories = [
        "All",
        "Classic",
        "Romantic",
        "Modern",
        "Outdoor",
        "Garden",
        "Rustic"
    ];

    const tips = [
        {
            title: "Make It Personal",
            description: "Include meaningful traditions and personal details that reflect your love story."
        },
        {
            title: "Choose a Meaningful Venue",
            description: "Select a wedding venue that reflects your personality and preferred wedding style."
        },
        {
            title: "Capture the Moments",
            description: "Focus on genuine emotions, family moments and unforgettable memories."
        }
    ];

    function filterWeddings(wedding, category, search) {

        const matchesCategory =
            category === "All" || wedding.style === category;

        const matchesSearch =
            wedding.title.toLowerCase().includes(search.toLowerCase()) ||
            wedding.style.toLowerCase().includes(search.toLowerCase()) ||
            wedding.location.toLowerCase().includes(search.toLowerCase());

        return wedding.title !== "" && matchesCategory && matchesSearch;
    }

    const {
        category,
        setCategory,
        search,
        setSearch,
        filteredItems: filteredWeddings
    } = useFilter(weddings, filterWeddings);

    return (
        <main className="bg-pink-50 min-h-screen">

            {/* Hero */}

            <Hero
                image={hero}
                subtitle="REAL LOVE STORIES"
                title="Real Weddings"
                description="Discover real weddings and unforgettable love stories."
                buttonText="Explore Real Weddings"
                link="#weddings"
            />

            {/* Search and Categories */}

            <SearchFilters
                placeholder="Search weddings..."
                search={search}
                setSearch={setSearch}
                categories={categories}
                category={category}
                setCategory={setCategory}
            />

            <p role="status" className="text-gray-600 text-center mt-6">
                    {status === "loading" && "Loading weddings..."}
                    {status === "error" && "Could not load weddings. Please refresh and try again."}
                    {status === "loaded" && (filteredWeddings.length + " weddings found")}
            </p>

            {/* Wedding Cards */}

            <div
                id="weddings"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto p-5"
            >

                {status === "loaded" && (filteredWeddings.length > 0 ? (

                    filteredWeddings.map((wedding) => (

                        <WeddingCard
                            key={wedding.id}
                            image={wedding.image}
                            title={wedding.title}
                            style={wedding.style}
                            description={wedding.description}
                            location={wedding.location}
                            date={wedding.date}
                            onReadStory={() => setSelectedWedding(wedding)}
                        />

                    ))

                ) : (

                    <p className="text-gray-600 text-center col-span-full">
                        No weddings found.
                    </p>

                ))}

            </div>

            {/* Wedding Details */}

            {selectedWedding && (

                <WeddingDetails
                    wedding={selectedWedding}
                    onClose={() => setSelectedWedding(null)}
                />

            )}
            

            {/* Wedding Tips */}

            <Tips
                title="Lessons from Real Weddings"
                description="Discover meaningful ideas from beautiful wedding celebrations."
                tips={tips}
            />




















        </main>
    );
}

export default RealWeddings;