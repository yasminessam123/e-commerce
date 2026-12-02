"use client";

import { useState } from "react";
import { FiPlus, FiX } from "react-icons/fi";
import { addAddress } from "@/actions/addresses.action";

export default function AddAddressButton({label} : {label : string }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    details: "",
    phone: "",
    city: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await addAddress(form);

    setLoading(false);

    if (res.ok) {
      setOpen(false);
      setForm({ name: "", details: "", phone: "", city: "" });
    } else {
      setError(res.message);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 cursor-pointer"
      >
        <FiPlus />
          {label}
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold">Add New Address</h2>
              <button onClick={() => setOpen(false)}>
                <FiX />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm">Address Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Home, Office"
                  required
                  className="w-full rounded-xl border px-4 py-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm">Full Address</label>
                <textarea
                  name="details"
                  value={form.details}
                  onChange={handleChange}
                  placeholder="Street, building, apartment..."
                  rows={3}
                  required
                  className="w-full rounded-xl border px-4 py-3 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-sm">Phone Number</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="01xxxxxxxxx"
                    required
                    className="w-full rounded-xl border px-4 py-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm">City</label>
                  <input
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Cairo"
                    required
                    className="w-full rounded-xl border px-4 py-3 text-sm"
                  />
                </div>
              </div>

              {error && <p className="text-sm text-red-500">{error}</p>}

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-xl bg-gray-100 py-3 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-xl bg-green-600 py-3 text-sm font-semibold text-white disabled:opacity-60"
                >
                  {loading ? "Adding..." : "Add Address"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}