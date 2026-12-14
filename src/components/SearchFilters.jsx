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
                        className={`cursor-pointer rounded-full border border-[#c58f9e] px-5 py-2 transition ${
                            category === item
                                ? "bg-[#343034] text-white hover:bg-[#8b5868]"
                                : "bg-white text-[#8b5868] hover:bg-[#f7e9ec]"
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
