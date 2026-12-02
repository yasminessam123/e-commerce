"use client";

import { createReview } from "@/actions/review.action";
import { useState } from "react";
import { FaStar, FaRegStar } from "react-icons/fa";
import { toast } from "sonner";

export default function ReviewForm({ productId }: { productId: string }) {
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || rating === 0) {
      toast.error("write a review");
      return;
    }
    setLoading(true);
    const res = await createReview(productId, { review : title , rating : rating });
    setLoading(false);
    if (res && res.data) {
      toast.success("Review added!");
      setTitle("");
      setRating(0);
    } else {
      toast.error(res.message || "error , Try again ");
    }
  }

  return (
    <>
    <form
      onSubmit={handleSubmit}
      className="mb-5 rounded-lg border border-gray-100 bg-gray-50 p-4"
    >
      <h3 className="mb-3 text-sm font-semibold text-gray-900">
        Write a Review
      </h3>

      <div className="mb-3 flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setRating(n)}
            className="text-yellow-400"
            aria-label={`Rate ${n}`}>
            {n <= rating ? (
              <FaStar className="h-5 w-5" />
            ) : (
              <FaRegStar className="h-5 w-5" />
            )}
          </button>
        ))}
      </div>

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Share your thoughts about this product..."
        className="mb-3 w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-green-500"
      />

      <button
        type="submit"
        disabled={loading}
        className="h-10 rounded-lg bg-green-600 px-5 text-sm font-medium text-white transition-colors hover:bg-green-700 disabled:opacity-60"
      >
        {loading ? "Submitting..." : "Submit Review"}
      </button>

    </form>

    </>
  );
}