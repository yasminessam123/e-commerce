"use client";

import { useState } from "react";
import { FaStar, FaRegStar, FaTrash, FaEdit } from "react-icons/fa";
import { updateReview, deleteReview } from "@/actions/review.action";
import { toast } from "sonner";

export default function ReviewItem({
  review,
  productId,
  isOwner,
}: {
  review: any;
  productId: string;
  isOwner: boolean;
}) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(review.review);
  const [editRating, setEditRating] = useState(review.rating);
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    setLoading(true);
    const res = await deleteReview(review._id, productId);
    setLoading(false);
    if (res.status === "success") {
      toast.success("Review deleted");
    } else {
      toast.error(res.message || "error, try again");
    }
  }

  async function handleUpdate() {
    if (!editText.trim() || editRating === 0) return;
    setLoading(true);
    const res = await updateReview(review._id, productId, {
      review: editText,
      rating: editRating,
    });
    setLoading(false);
    if (res.status === "success" || res.data) {
      toast.success("Review updated");
      setEditing(false);
    } else {
      toast.error(res.message || "error, try again");
    }
  }

  return (
    <div className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-gray-900">
          {review.user.name}
        </p>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">
            {new Date(review.createdAt).toLocaleDateString()}
          </span>
          {isOwner && !editing && (
            <>
              <button
                onClick={() => setEditing(true)}
                aria-label="Edit"
                className="text-gray-400 hover:text-green-600"
              >
                <FaEdit className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={handleDelete}
                disabled={loading}
                aria-label="Delete"
                className="text-gray-400 hover:text-red-500"
              >
                <FaTrash className="h-3.5 w-3.5" />
              </button>
            </>
          )}
        </div>
      </div>
      {editing ? (
        <div className="mt-2">
          <div className="mb-2 flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setEditRating(n)}
                className="text-yellow-400"
                aria-label={`Rate ${n}`}
              >
                {n <= editRating ? (
                  <FaStar className="h-4 w-4" />
                ) : (
                  <FaRegStar className="h-4 w-4" />
                )}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="mb-2 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-green-500"
          />
          <div className="flex gap-2">
            <button
              onClick={handleUpdate}
              disabled={loading}
              className="h-8 rounded-lg bg-green-600 px-4 text-xs font-medium text-white hover:bg-green-700 disabled:opacity-60"
            >
              Save
            </button>
            <button
              onClick={() => setEditing(false)}
              className="h-8 rounded-lg border border-gray-200 px-4 text-xs text-gray-600 hover:border-gray-300"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-1 flex items-center gap-0.5 text-yellow-400">
            {[1, 2, 3, 4, 5].map((n) =>
              n <= review.rating ? (
                <FaStar key={n} className="h-3 w-3" />
              ) : (
                <FaRegStar key={n} className="h-3 w-3" />
              )
            )}
          </div>
          <p className="mt-2 text-sm text-gray-600">{review.review}</p>
        </>
      )}
    </div>
  );
}