import { useState } from "react";

function useFilter(items, filterItems) {

    const [category, setCategory] = useState("All");
    const [search, setSearch] = useState("");

    const filteredItems = items.filter((item) => {
        return filterItems(item, category, search);
    });

    return {
        category,
        setCategory,
        search,
        setSearch,
        filteredItems
    };
}

export default useFilter;