import dresses from "../assets/shop/categories/dresses.jpg";
import shoes from "../assets/shop/categories/shoes.jpg";
import accessories from "../assets/shop/categories/accessories.jpg";
import veils from "../assets/shop/categories/veils.jpg";
import invitations from "../assets/shop/categories/invitations.jpg";
import tiaras from "../assets/shop/categories/tiaras.jpg";

function ShopCategories({ onSelectCategory }) {

    const categories = [
        {
            name: "Wedding Dresses",
            image: dresses
        },
        {
            name: "Shoes",
            image: shoes
        },
        {
            name: "Accessories",
            image: accessories
        },
        {
            name: "Veils",
            image: veils
        },
        {
            name: "Wedding Invitations",
            image: invitations
        },
        {
            name: "Tiaras & Hair Accessories",
            image: tiaras
        }
    ];

    return (
        <section className="py-12 px-5">

            <h2 className="text-3xl font-serif text-pink-900 text-center">
                Popular Categories
            </h2>

            <p className="text-gray-600 text-center mt-3">
                Explore our beautiful wedding essentials.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 max-w-7xl mx-auto mt-8">

                {categories.map((item) => (

                    <button
                        key={item.name}
                        onClick={() => onSelectCategory(item.name)}
                        className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg flex flex-col cursor-pointer"
                    >

                        <img
                            src={item.image}
                            alt={item.name}
                            className="w-full aspect-square object-cover"
                        />

                        <h3 className="flex w-full flex-1 items-center justify-center p-4 text-center font-medium text-[#8b5868]">
                            {item.name}
                        </h3>

                    </button>

                ))}

            </div>

        </section>
    );
}

export default ShopCategories;
