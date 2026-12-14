
import { useState } from "react";

 function VendorForm({ onClose, onSave, vendorToEdit }) {
  const [formData, setFormData] = useState(
    vendorToEdit || {
      name: "",
      category: "Photography",
      contact: "",
      email: "",
      phone: "",
      price: "",
      status: "Reviewing",
      contract: "Pending",
      rating: 0,
      notes: ""
    }
  );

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
    onSave({
      ...formData,
      price: Number(formData.price),
      rating: Number(formData.rating)
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4">
      <form onSubmit={handleSubmit} className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-rose-500">Vendor details</p>
            <h2 className="mt-1 font-serif text-3xl">{vendorToEdit ? "Edit vendor" : "Add a vendor"}</h2>
          </div>
          <button type="button" onClick={onClose} className="text-2xl text-stone-400 hover:text-rose-600">×</button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-semibold text-stone-600">
            Business name *
            <input required name="name" value={formData.name} onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-rose-100 px-3 py-2.5 text-sm outline-none focus:border-rose-400" placeholder="e.g. Studio Poppy" />
          </label>

          <label className="text-xs font-semibold text-stone-600">
            Category
            <select name="category" value={formData.category} onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-rose-100 bg-white px-3 py-2.5 text-sm outline-none focus:border-rose-400">
              <option>Photography</option>
              <option>Venue</option>
              <option>Florist</option>
              <option>Catering</option>
              <option>Music & DJ</option>
              <option>Beauty</option>
              <option>Attire</option>
              <option>Other</option>
            </select>
          </label>

          <label className="text-xs font-semibold text-stone-600">
            Contact person
            <input name="contact" value={formData.contact} onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-rose-100 px-3 py-2.5 text-sm outline-none focus:border-rose-400" placeholder="Contact name" />
          </label>

          <label className="text-xs font-semibold text-stone-600">
            Email
            <input type="email" name="email" value={formData.email} onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-rose-100 px-3 py-2.5 text-sm outline-none focus:border-rose-400" placeholder="hello@vendor.com" />
          </label>

          <label className="text-xs font-semibold text-stone-600">
            Phone
            <input name="phone" value={formData.phone} onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-rose-100 px-3 py-2.5 text-sm outline-none focus:border-rose-400" placeholder="+33 ..." />
          </label>

          <label className="text-xs font-semibold text-stone-600">
            Estimated price ($)
            <input type="number" min="0" name="price" value={formData.price} onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-rose-100 px-3 py-2.5 text-sm outline-none focus:border-rose-400" placeholder="2500" />
          </label>

          <label className="text-xs font-semibold text-stone-600">
            Vendor status
            <select name="status" value={formData.status} onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-rose-100 bg-white px-3 py-2.5 text-sm outline-none focus:border-rose-400">
              <option>Reviewing</option><option>Confirmed</option><option>Contacted</option>
            </select>
          </label>

          <label className="text-xs font-semibold text-stone-600">
            Contract
            <select name="contract" value={formData.contract} onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-rose-100 bg-white px-3 py-2.5 text-sm outline-none focus:border-rose-400">
              <option>Pending</option><option>Signed</option><option>Not required</option>
            </select>
          </label>

          <label className="text-xs font-semibold text-stone-600 sm:col-span-2">
            Notes
            <textarea name="notes" value={formData.notes} onChange={handleChange} rows="3"
              className="mt-2 w-full rounded-xl border border-rose-100 px-3 py-2.5 text-sm outline-none focus:border-rose-400" placeholder="Add details or reminders..." />
          </label>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-full border border-rose-200 px-5 py-2.5 text-xs font-semibold text-stone-600">Cancel</button>
          <button type="submit" className="rounded-full bg-rose-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-rose-700">
            {vendorToEdit ? "Save Changes" : "Save Vendor"}
          </button>
        </div>
      </form>
    </div>
  );
}
export default VendorForm;