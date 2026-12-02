"use client";

import { useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import { deleteAddress } from "@/actions/addresses.action";

export default function DeleteAddressButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    setLoading(true);
    const res = await deleteAddress(id);
    setLoading(false);

    if (!res.ok) {
      alert(res.message);
    }
  }

  return (
    <button
      aria-label="Delete"
      onClick={handleDelete}
      disabled={loading}
      className="rounded-lg border p-2 text-gray-400 hover:text-red-500 disabled:opacity-50 cursor-pointer"
    >
      <FiTrash2 />
    </button>
  );
}