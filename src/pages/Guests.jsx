
import { useEffect, useState } from "react";

import GuestsHeading from "../components/GuestsHeading";
import SummaryCardsGuests from "../components/SummaryCardsGuests";
import GuestForm from "../components/GuestForm";
import GuestList from "../components/GuestList";
import GuestInsights from "../components/GuestInsights";

import { getGuests, addGuest, updateGuest, deleteGuest } from "../guestApi";

function Guests() {
  const [guests, setGuests] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isActive = true;

    async function fetchGuests() {
      try {
        const data = await getGuests();
        if (isActive) {
          setGuests(data);
          setErrorMessage("");
        }
      } catch {
        if (isActive) {
          setErrorMessage("Could not connect to the API. Make sure JSON Server is running.");
        }
      } finally {
        if (isActive) setLoading(false);
      }
    }

    fetchGuests();
    return () => {
      isActive = false;
    };
  }, []);

  async function handleAddGuest(newGuest) {
    try {
      const savedGuest = await addGuest(newGuest);
      setGuests((currentGuests) => [...currentGuests, savedGuest]);
      setShowForm(false);
    } catch {
      setErrorMessage("The guest could not be added. Please try again.");
    }
  }

  async function handleStatusChange(id, newStatus) {
    try {
      const updatedGuest = await updateGuest(id, { status: newStatus });
      const updatedGuests = guests.map((guest) => {
        if (guest.id === id) {
          return updatedGuest;
        }
        return guest;
      });
      setGuests(updatedGuests);
    } catch {
      setErrorMessage("Could not update this guest.");
    }
  }

  async function handleDeleteGuest(id) {
    const shouldDelete = window.confirm("Are you sure you want to delete this guest?");

    if (shouldDelete) {
      try {
        await deleteGuest(id);
        const remainingGuests = guests.filter((guest) => guest.id !== id);
        setGuests(remainingGuests);
    } catch {
        setErrorMessage("Could not delete this guest.");
      }
    }
  }

  function handleExport() {
    const headings = ["Name", "Email", "Group", "Plus Ones", "Status", "Meal", "Table"];
    const rows = guests.map((guest) => [
      guest.name,
      guest.email,
      guest.group,
      guest.plusOne,
      guest.status,
      guest.meal,
      guest.table
    ]);

    const csvContent = [headings, ...rows]
      .map((row) => row.map((value) => `"${String(value ?? "").replaceAll('"', '""')}"`).join(","))
      .join("\n");

    const file = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const fileUrl = URL.createObjectURL(file);
    link.href = fileUrl;
    link.download = "wedding-guests.csv";
    link.click();
    URL.revokeObjectURL(fileUrl);
  }

  // Search by guest name or email, then apply the selected RSVP filter
  const filteredGuests = guests.filter((guest) => {
    const matchesSearch =
      String(guest.name ?? "").toLowerCase().includes(searchText.toLowerCase()) ||
      (guest.email || "").toLowerCase().includes(searchText.toLowerCase());

    const matchesFilter = activeFilter === "All" || guest.status === activeFilter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="planning-page min-h-screen">
      <main className="mx-auto max-w-7xl px-5 py-9 sm:py-12">
        <GuestsHeading
          onAddGuest={() => setShowForm(true)}
          onExport={handleExport}
        />

        <div className="mt-8">
          <SummaryCardsGuests guests={guests} />
        </div>

        <section className="mt-10">
          <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-rose-500">Your wedding circle</p>
              <h2 className="mt-1 font-serif text-3xl text-ink">All Guests</h2>
              <p className="mt-1 text-xs text-stone-400">Keep every invitation and response beautifully organized.</p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search guests..."
                className="w-full rounded-full border border-rose-100 bg-white px-4 py-2.5 text-xs outline-none focus:border-rose-400 sm:w-56"
              />
              <select
                value={activeFilter}
                onChange={(event) => setActiveFilter(event.target.value)}
                className="rounded-full border border-rose-100 bg-white px-4 py-2.5 text-xs text-stone-600 outline-none focus:border-rose-400"
              >
                <option value="All">All statuses</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Pending">Pending</option>
                <option value="Declined">Declined</option>
              </select>
            </div>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            {["All", "Confirmed", "Pending", "Declined"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-xs transition ${
                  activeFilter === filter
                    ? "bg-rose-700 text-white"
                    : "border border-rose-100 bg-white text-stone-500 hover:bg-rose-50"
                }`}
              >
                {filter}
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
              Loading guests...
            </div>
          ) : (
            <GuestList
              guests={filteredGuests}
              onStatusChange={handleStatusChange}
              onDelete={handleDeleteGuest}
            />
          )}
        </section>

        <section className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="rounded-2xl border border-rose-100 bg-white p-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-rose-500">A thoughtful detail</p>
            <h2 className="mt-2 font-serif text-2xl">Every seat tells a story.</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-stone-500">
              Once your guests have replied, you can use their meal preferences and table assignments
              to prepare a seating plan that makes everyone feel at home.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs text-rose-700">
              <span className="rounded-full bg-rose-50 px-3 py-2">♡ Family</span>
              <span className="rounded-full bg-rose-50 px-3 py-2">✿ Friends</span>
              <span className="rounded-full bg-rose-50 px-3 py-2">♧ Special guests</span>
            </div>
          </div>

          <GuestInsights guests={guests} />
        </section>
      </main>

      {showForm && (
        <GuestForm
          onClose={() => setShowForm(false)}
          onSave={handleAddGuest}
        />
      )}
    </div>
  );
}

export default Guests;
