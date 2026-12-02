"use client";

import { useState } from "react";
import { FiPackage, FiStar, FiTruck } from "react-icons/fi";
import ReviewForm from "../ReviewForm/ReviewForm";
import ReviewItem from "../ReviewItem/ReviewItem";

const tabs = [
  { id: "details", label: "Product Details", icon: FiPackage },
  { id: "reviews", label: "Reviews", icon: FiStar },
  { id: "shipping", label: "Shipping & Returns", icon: FiTruck },
];

export default function ProductTabs({
  details,
  reviews,
  reviewsCount,
  productId,
  currentUserId
}: {
  details: React.ReactNode;
  reviews: any[];
  reviewsCount: number;
  productId: string;
  currentUserId : string | undefined;
}) {
  const [tab, setTab] = useState("details");

  return (
    <div className="mt-8 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
      <div className="flex overflow-x-auto border-b border-gray-100">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 cursor-pointer px-5 py-3.5 text-xs font-medium transition-colors ${
              tab === id
                ? "border-green-600 bg-green-50 text-green-600"
                : "border-transparent text-gray-600 hover:text-green-600"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {id === "reviews" ? `Reviews (${reviewsCount})` : label}
          </button>
        ))}
      </div>

      <div className="p-5 sm:p-6">
        {tab === "details" && details}

        {tab === "reviews" && (
          <>
            <ReviewForm productId={productId} />
            {            reviews.length === 0 ? (
            <p className="text-sm text-gray-500">No reviews yet.</p>) : (
            <div className="space-y-4">
              {reviews.map((review: any) => (
                <ReviewItem
                 key={review._id}
                 review={review}
                 productId={productId}
                 isOwner={review.user._id === currentUserId}
                />
              ))}
            </div>
            )}
          </>
        )}

        {tab === "shipping" && (
          <div className="text-sm text-gray-600">
            <p>Free delivery on orders over 550 EGP.</p>
            <p className="mt-2">
              30-day return policy with money back guarantee.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
