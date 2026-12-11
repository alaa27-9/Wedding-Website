function SearchFilters({
    placeholder,
    search,
    setSearch,
    categories,
    category,
    setCategory
}) {

    return (
        <div>

            {/* Search */}

            <div className="flex justify-center p-5">

                <input
                    type="text"
                    placeholder={placeholder}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border rounded-full px-5 py-3 w-full max-w-md bg-white"
                />

            </div>

            {/* Categories */}

            <div className="flex flex-wrap justify-center gap-3 p-5">

                {categories.map((item) => (

                    <button
                        key={item}
                        onClick={() => setCategory(item)}
                        className={`border border-pink-900 rounded-full px-5 py-2 cursor-pointer ${
                            category === item
                                ? "bg-pink-900 text-white"
                                : "bg-white text-pink-900 hover:bg-pink-100"
                        }`}
                    >
                        {item}
                    </button>

                ))}

            </div>

        </div>
    );
}

export default SearchFilters;