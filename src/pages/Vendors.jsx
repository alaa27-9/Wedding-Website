import { useEffect, useState } from "react";
import Header from "../components/Header";
import PageHeading from "../components/PageHeading";
import SummaryCards from "../components/SummaryCards";
import VendorCard from "../components/VendorCard";
import VendorForm from "../components/VendorForm";
import ContractOverview from "../components/ContractOverview";
import Footer from "../components/Footer";
import { getVendors, addVendor, updateVendor, deleteVendor } from "./vendorApi";

function Vendors() {
  const [vendors, setVendors] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeStatus, setActiveStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [vendorToEdit, setVendorToEdit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const categories = [
    "All", "Photography", "Venue", "Florist", "Catering",
    "Music & DJ", "Beauty", "Attire", "Other"
  ];

  // Load vendors from the API when the page opens
  useEffect(() => {
    loadVendors();
  }, []);

  async function loadVendors() {
    try {
      setLoading(true);
      const data = await getVendors();
      setVendors(data);
      setErrorMessage("");
    } catch (error) {
      setErrorMessage("Could not connect to the API. Please make sure JSON Server is running.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveVendor(vendorData) {
    try {
      if (vendorToEdit) {
        const updatedVendor = await updateVendor(vendorToEdit.id, vendorData);
        const updatedList = vendors.map((vendor) => {
          if (vendor.id === vendorToEdit.id) {
            return updatedVendor;
          }
          return vendor;
        });
        setVendors(updatedList);
      } else {
        const savedVendor = await addVendor(vendorData);
        setVendors([...vendors, savedVendor]);
      }

      setShowForm(false);
      setVendorToEdit(null);
      setErrorMessage("");
    } catch (error) {
      setErrorMessage("Could not save vendor. Please try again.");
    }
  }

  function handleEditVendor(vendor) {
    setVendorToEdit(vendor);
    setShowForm(true);
  }

  async function handleDeleteVendor(id) {
    const shouldDelete = window.confirm("Are you sure you want to delete this vendor?");

    if (shouldDelete) {
      try {
        await deleteVendor(id);
        const updatedList = vendors.filter((vendor) => vendor.id !== id);
        setVendors(updatedList);
      } catch (error) {
        setErrorMessage("Could not delete this vendor.");
      }
    }
  }

  function handleExport() {
    const headings = ["Name", "Category", "Contact", "Email", "Phone", "Price", "Status", "Contract"];
    const rows = vendors.map((vendor) => [
      vendor.name, vendor.category, vendor.contact, vendor.email,
      vendor.phone, vendor.price, vendor.status, vendor.contract
    ]);

    const csvContent = [headings, ...rows]
      .map((row) => row.map((value) => `"${String(value ?? "").replaceAll('"', '""')}"`).join(","))
      .join("\n");

    const file = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const fileUrl = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = "wedding-vendors.csv";
    link.click();
    URL.revokeObjectURL(fileUrl);
  }

  // Search by name, category, or contact person
  const filteredVendors = vendors.filter((vendor) => {
    const search = searchText.toLowerCase();

    const matchesSearch =
      vendor.name.toLowerCase().includes(search) ||
      vendor.category.toLowerCase().includes(search) ||
      (vendor.contact || "").toLowerCase().includes(search);

    const matchesCategory =
      activeCategory === "All" || vendor.category === activeCategory;

    const matchesStatus =
      activeStatus === "All" || vendor.status === activeStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  function closeForm() {
    setShowForm(false);
    setVendorToEdit(null);
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-7xl px-5 py-9 sm:py-12">
        <PageHeading
          onAddVendor={() => {
            setVendorToEdit(null);
            setShowForm(true);
          }}
          onExport={handleExport}
        />

        <div className="mt-8">
          <SummaryCards vendors={vendors} />
        </div>

        <section className="mt-10">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-rose-500">Your trusted creative team</p>
              <h2 className="mt-1 font-serif text-3xl text-ink">Our Vendors</h2>
              <p className="mt-1 text-xs text-stone-400">A curated directory of the people making your day unforgettable.</p>
            </div>

            <input
              type="text"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search vendors or contacts..."
              className="w-full rounded-full border border-rose-100 bg-white px-4 py-2.5 text-xs outline-none focus:border-rose-400 sm:w-72"
            />
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs transition ${
                  activeCategory === category
                    ? "bg-rose-700 text-white"
                    : "border border-rose-100 bg-white text-stone-500 hover:bg-rose-50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mb-5 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[10px] font-semibold uppercase tracking-wider text-stone-400">Status</span>
            {["All", "Confirmed", "Reviewing", "Contacted"].map((status) => (
              <button
                key={status}
                onClick={() => setActiveStatus(status)}
                className={`rounded-full px-3 py-1.5 text-[11px] ${
                  activeStatus === status
                    ? "bg-rose-100 text-rose-800"
                    : "text-stone-500 hover:bg-white"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {errorMessage && (
            <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
              {errorMessage}
            </div>
          )}

          {loading ? (
            <div className="rounded-2xl border border-rose-100 bg-white p-10 text-center text-sm text-stone-500">
              Loading vendors...
            </div>
          ) : filteredVendors.length === 0 ? (
            <div className="rounded-2xl border border-rose-100 bg-white p-10 text-center">
              <p className="font-serif text-2xl text-ink">No vendors found</p>
              <p className="mt-2 text-sm text-stone-500">Try another category or search term.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredVendors.map((vendor) => (
                <VendorCard
                  key={vendor.id}
                  vendor={vendor}
                  onEdit={handleEditVendor}
                  onDelete={handleDeleteVendor}
                />
              ))}
            </div>
          )}
        </section>

        <div className="mt-8">
          <ContractOverview vendors={vendors} />
        </div>
      </main>

      <Footer />

      {showForm && (
        <VendorForm
          onClose={closeForm}
          onSave={handleSaveVendor}
          vendorToEdit={vendorToEdit}
        />
      )}
    </div>
  );
}

export default Vendors;
