import { useState } from "react";

 function GuestForm({ onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    group: "Family",
    plusOne: 0,
    status: "Pending",
    table: "Not assigned",
    meal: "Standard"
  });

  function handleChange(event) {
    const fieldName = event.target.name;
    const fieldValue = event.target.value;

    setFormData({
      ...formData,
      [fieldName]: fieldValue
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newGuest = {
      ...formData,
      plusOne: Number(formData.plusOne)
    };

    onSave(newGuest);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-rose-500">Guest details</p>
            <h2 className="mt-1 font-serif text-3xl">Add a guest</h2>
          </div>
          <button type="button" onClick={onClose} className="text-2xl text-stone-400 hover:text-rose-600">×</button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-semibold text-stone-600">
            Full name *
            <input required name="name" value={formData.name} onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-rose-100 px-3 py-2.5 text-sm outline-none focus:border-rose-400" placeholder="e.g. Olivia Martin" />
          </label>

          <label className="text-xs font-semibold text-stone-600">
            Email
            <input type="email" name="email" value={formData.email} onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-rose-100 px-3 py-2.5 text-sm outline-none focus:border-rose-400" placeholder="name@email.com" />
          </label>

          <label className="text-xs font-semibold text-stone-600">
            Guest group
            <select name="group" value={formData.group} onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-rose-100 bg-white px-3 py-2.5 text-sm outline-none focus:border-rose-400">
              <option>Family</option><option>Friends</option><option>Work</option><option>Other</option>
            </select>
          </label>

          <label className="text-xs font-semibold text-stone-600">
            Plus ones
            <input type="number" min="0" name="plusOne" value={formData.plusOne} onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-rose-100 px-3 py-2.5 text-sm outline-none focus:border-rose-400" />
          </label>

          <label className="text-xs font-semibold text-stone-600">
            RSVP status
            <select name="status" value={formData.status} onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-rose-100 bg-white px-3 py-2.5 text-sm outline-none focus:border-rose-400">
              <option>Pending</option><option>Confirmed</option><option>Declined</option>
            </select>
          </label>

          <label className="text-xs font-semibold text-stone-600">
            Meal preference
            <select name="meal" value={formData.meal} onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-rose-100 bg-white px-3 py-2.5 text-sm outline-none focus:border-rose-400">
              <option>Standard</option><option>Vegetarian</option><option>Vegan</option><option>Gluten-Free</option>
            </select>
          </label>
        </div>

        <label className="mt-4 block text-xs font-semibold text-stone-600">
          Table
          <input name="table" value={formData.table} onChange={handleChange}
            className="mt-2 w-full rounded-xl border border-rose-100 px-3 py-2.5 text-sm outline-none focus:border-rose-400" />
        </label>

        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-full border border-rose-200 px-5 py-2.5 text-xs font-semibold text-stone-600">Cancel</button>
          <button type="submit" className="rounded-full bg-rose-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-rose-700">Save Guest</button>
        </div>
      </form>
    </div>
  );
}
export default GuestForm;
