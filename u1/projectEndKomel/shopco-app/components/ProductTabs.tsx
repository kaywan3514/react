// کامپوننت نطرات و تب ها ::
"use client";
import { useState } from "react";
import { Star, SlidersHorizontal } from "lucide-react";

// دیتای ثابت برای نظرات دقیقاً مثل عکس فیگما
const mockReviews = [
  {
    id: 1,
    name: "Samantha D.",
    text: '"I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It\'s become my favorite go-to shirt."',
    date: "Posted on August 14, 2023",
    rating: 5,
  },
  {
    id: 2,
    name: "Alex M.",
    text: '"The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I\'m quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me."',
    date: "Posted on August 15, 2023",
    rating: 5,
  },
  {
    id: 3,
    name: "Ethan R.",
    text: '"This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer\'s touch in every aspect of this shirt."',
    date: "Posted on August 16, 2023",
    rating: 4,
  },
  {
    id: 4,
    name: "Olivia P.",
    text: '"As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It\'s evident that the designer poured their creativity into making this t-shirt stand out."',
    date: "Posted on August 17, 2023",
    rating: 4,
  },
  {
    id: 5,
    name: "Liam K.",
    text: "\"This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art that reflects my passion for both design and fashion.\"",
    date: "Posted on August 18, 2023",
    rating: 5,
  },
  {
    id: 6,
    name: "Ava H.",
    text: "\"I'm not just wearing a t-shirt; I'm wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter.\"",
    date: "Posted on August 19, 2023",
    rating: 4,
  },
];

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState("Reviews");

  const tabs = ["Product Details", "Rating & Reviews", "FAQs"];

  return (
    <div className="w-full mt-16 md:mt-24">
      {/* تب‌ها */}
      <div className="flex border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 pb-4 text-sm md:text-lg font-medium transition-colors ${
              activeTab === tab
                ? "border-b-2 border-black text-black"
                : "text-gray-500 hover:text-black"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* محتوای تب Reviews */}
      {activeTab === "Reviews" && (
        <div className="pt-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl md:text-2xl font-bold">
              All Reviews{" "}
              <span className="text-gray-400 text-sm font-normal">(451)</span>
            </h3>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full bg-[#F0F0F0] flex items-center justify-center hover:bg-gray-200">
                <SlidersHorizontal size={18} />
              </button>
              <button className="bg-black text-white px-4 md:px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition">
                Write a Review
              </button>
            </div>
          </div>

          {/* گرید نظرات */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {mockReviews.map((review) => (
              <div
                key={review.id}
                className="border border-gray-200 rounded-[20px] p-6"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex text-[#FFC633]">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        fill={i < review.rating ? "currentColor" : "none"}
                        stroke="currentColor"
                      />
                    ))}
                  </div>
                  <button className="text-gray-400 hover:text-black">
                    •••
                  </button>
                </div>
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  {review.name}{" "}
                  <span className="bg-green-500 text-white rounded-full p-0.5">
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-4">
                  {review.text}
                </p>
                <p className="text-gray-400 text-xs font-medium">
                  {review.date}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button className="border border-gray-300 px-10 py-3 rounded-full font-medium hover:bg-gray-50 transition">
              Load More Reviews
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
