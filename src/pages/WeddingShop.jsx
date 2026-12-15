import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { hasSavedSession, getSavedUser } from "../authStorage.js";
import { addShopExpense } from "../expenseApi.js";
import Hero from "../components/Hero.jsx";
import ShopCategories from "../components/ShopCategories.jsx";
import ProductCard from "../components/ProductCard.jsx";
import ProductDetails from "../components/ProductDetails.jsx";
import Tips from "../components/Tips.jsx";
import SearchFilters from "../components/SearchFilters.jsx";
import useCollection from "../hooks/useCollection.js";
import useFilter from "../hooks/useFilter.js";
import hero from "../assets/shop/hero.jpg";

function WeddingShop() {

    const [price, setPrice] = useState("All");
    const [selectedProduct, setSelectedProduct] = useState(null);
    const { items: products, status } = useCollection("products.json");

    const navigate = useNavigate();
    const location = useLocation();
    const [saving, setSaving] = useState(false);
    const [notice, setNotice] = useState(null);
    const returnId = new URLSearchParams(location.search).get("product");
    const activeProduct = selectedProduct || products.find(item => String(item.id) === returnId);

    function closeProduct() {
        setSelectedProduct(null);
        if (returnId) navigate(location.pathname, { replace: true });
    }

    async function addToCart(product) {
        if (saving) return;
        if (!hasSavedSession() || !getSavedUser()?.uid) {
            navigate("/login", { state: { from: location.pathname + "?product=" + product.id } });
            return;
        }
        setSaving(true);
        setNotice(null);
        try {
            const expense = await addShopExpense(product);
            setNotice({ expense });
            if (activeProduct) closeProduct();
        } catch {
            setNotice({ error: true });
        } finally {
            setSaving(false);
        }
    }

    const categories = [
        "All",
        "Wedding Dresses",
        "Shoes",
        "Accessories",
        "Veils",
        "Wedding Invitations",
        "Tiaras & Hair Accessories"
    ];

    const tips = [
        {
            title: "Start Shopping Early",
            description: "Give yourself enough time to explore different styles and find the perfect wedding essentials."
        },
        {
            title: "Set Your Budget",
            description: "Plan your budget before shopping and focus on the items that matter most to you."
        },
        {
            title: "Choose Comfort & Style",
            description: "Select pieces that reflect your personality while keeping you comfortable on your special day."
        }
    ];

    function filterProducts(product, category, search) {

        const matchesCategory =
            category === "All" || product.category === category;

        const matchesSearch =
            product.title.toLowerCase().includes(search.toLowerCase()) ||
            product.category.toLowerCase().includes(search.toLowerCase());

        const matchesPrice =
            price === "All" ||
            (price === "Under 100" && product.price < 100) ||
            (price === "100 - 500" && product.price >= 100 && product.price <= 500) ||
            (price === "Over 500" && product.price > 500);

        return matchesCategory && matchesSearch && matchesPrice;
    }

    const {
        category,
        setCategory,
        search,
        setSearch,
        filteredItems: filteredProducts
    } = useFilter(products, filterProducts);

    function resetFilters() {
        setCategory("All");
        setSearch("");
        setPrice("All");
    }

    return (
        <main className="bg-pink-50 min-h-screen">

            {/* Hero */}

            <Hero
                image={hero}
                subtitle="BRIDAL COLLECTION"
                title="Wedding Shop"
                description="Find everything you need for your special day."
                buttonText="Explore Products"
                link="#products"
            />

            {/* Popular Categories */}

            <ShopCategories
                onSelectCategory={setCategory}
            />

            {/* Products Section */}

            <section id="products" className="py-12 px-5">

                <h2 className="text-3xl font-serif text-pink-900 text-center">
                    Explore Our Collection
                </h2>

                <p className="text-gray-600 text-center mt-3">
                    Find the perfect essentials for your wedding day.
                </p>

                {/* Search and Categories */}

                <SearchFilters
                    placeholder="Search products..."
                    search={search}
                    setSearch={setSearch}
                    categories={categories}
                    category={category}
                    setCategory={setCategory}
                />

                {/* Price Filter */}

                <div className="flex flex-wrap justify-center items-center gap-4 mt-6">

                    <label
                        htmlFor="price-filter"
                        className="text-pink-900 font-medium"
                    >
                        Price:
                    </label>

                    <select
                        id="price-filter"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="border rounded-lg px-4 py-2 bg-white"
                    >

                        <option value="All">
                            All Prices
                        </option>

                        <option value="Under 100">
                            Under $100
                        </option>

                        <option value="100 - 500">
                            $100 - $500
                        </option>

                        <option value="Over 500">
                            Over $500
                        </option>

                    </select>

                    <button
                        onClick={resetFilters}
                        className="cursor-pointer rounded-full border border-[#c58f9e] bg-white px-5 py-2 text-[#8b5868] transition hover:bg-[#343034] hover:text-white"
                    >
                        Reset Filters
                    </button>

                </div>

                {/* Number Of Products */}

                <p role="status" className="text-gray-600 text-center mt-6">
                    {status === "loading" && "Loading products..."}
                    {status === "error" && "Could not load products. Please refresh and try again."}
                    {status === "loaded" && (filteredProducts.length + " products found")}
                </p>

                {/* Product Cards */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto mt-8">

                    {status === "loaded" && (filteredProducts.length > 0 ? (

                        filteredProducts.map((product) => (

                            <ProductCard
                                key={product.id}
                                image={product.image}
                                title={product.title}
                                category={product.category}
                                description={product.description}
                                price={product.price}
                                onAddToCart={saving ? undefined : () => addToCart(product)}
                                onViewDetails={() => setSelectedProduct(product)}
                            />

                        ))

                    ) : (

                        <p className="text-gray-600 text-center col-span-full">
                            No products found.
                        </p>

                    ))}

                </div>

            </section>

            {/* Shopping Tips */}

            <Tips
                title="Bridal Shopping Tips"
                description="Make your wedding shopping experience easier and more enjoyable."
                tips={tips}
            />

            {/* Product Details */}

            {activeProduct && (

                <ProductDetails
                    product={activeProduct}
                    onClose={closeProduct}
                    onAddToCart={saving ? undefined : () => addToCart(activeProduct)}
                />

            )}

            {notice && (
                <div role="status" className="fixed bottom-5 left-1/2 z-[60] flex w-max max-w-[94vw] -translate-x-1/2 items-center gap-4 rounded-xl bg-[#343034] px-5 py-3 text-sm text-white shadow-lg">
                    {notice.error ? "Could not save to your budget. Please try again." : (
                        <span>
                            {notice.expense.title} &times; {notice.expense.quantity} added to your budget.{" "}
                            <a href="/budget-tracker#expenses" className="underline">View budget</a>
                        </span>
                    )}
                    <button aria-label="Dismiss" onClick={() => setNotice(null)}>&times;</button>
                </div>
            )}
        </main>
    );
}

export default WeddingShop;
