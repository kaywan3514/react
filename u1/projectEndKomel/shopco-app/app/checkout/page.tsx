// !  سفارشات :
// ! ساخت صحفه تسویه حساب :
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import { useOrderStore } from "@/store/orderStore"; // 👈

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const addOrder = useOrderStore((state) => state.addOrder); // 👈
  // محاسبات مالی
  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const discountAmount = subtotal * 0.2;
  const deliveryFee = 15;
  const total = subtotal - discountAmount + deliveryFee;

  // اگر سبد خرید خالی بود
  if (items.length === 0) {
    return (
      <div className="max-w-[1240px] mx-auto px-4 py-20 text-center flex flex-col items-center">
        <h1 className="text-3xl font-black uppercase mb-4">
          Your Cart is Empty
        </h1>
        <Link
          href="/shop"
          className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition mt-4"
        >
          Go back to Shop
        </Link>
      </div>
    );
  }

  // ! تغیر تابع برای بحث سفارشات ::
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // شبیه‌سازی پروسه پرداخت
    setTimeout(() => {
      // 👇 ذخیره سفارش در استور 👇
      addOrder({
        id: ` ORD-${Math.floor(Math.random() * 1000000)}`, // تولید شماره سفارش تصادفی
        date: new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
        items: [...items],
        total: total,
        status: "Processing",
      });

      clearCart();
      toast.success("Order placed successfully! Thank you for shopping.", {
        duration: 4000,
      });
      router.push("/profile"); // 👈 هدایت به پروفایل به جای صفحه اصلی
    }, 2000);
  };
  // ------------------------
  // const handlePlaceOrder = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setIsProcessing(true);

  //   // شبیه‌سازی پروسه پرداخت (تاخیر 2 ثانیه‌ای)
  //   setTimeout(() => {
  //     clearCart();
  //     toast.success("Order placed successfully! Thank you for shopping.", {
  //       duration: 4000,
  //     });
  //     router.push("/");
  //   }, 2000);
  // };

  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-0 py-10">
      <h1 className="text-3xl md:text-[40px] font-black uppercase mb-8">
        Checkout
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* فرم اطلاعات ارسال (سمت چپ) */}
        <div className="flex-1">
          <form onSubmit={handlePlaceOrder} className="flex flex-col gap-6">
            <div>
              <h2 className="text-xl font-bold mb-4">Shipping Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  defaultValue={user?.firstName || ""}
                  required
                  className="w-full bg-[#F0F0F0] rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/20 text-sm"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  defaultValue={user?.lastName || ""}
                  required
                  className="w-full bg-[#F0F0F0] rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/20 text-sm"
                />
              </div>
              <input
                type="email"
                placeholder="Email Address"
                required
                className="w-full bg-[#F0F0F0] rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/20 text-sm mt-4"
              />
              <input
                type="text"
                placeholder="Street Address"
                required
                className="w-full bg-[#F0F0F0] rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/20 text-sm mt-4"
              />
              <div className="grid grid-cols-2 gap-4 mt-4">
                <input
                  type="text"
                  placeholder="City"
                  required
                  className="w-full bg-[#F0F0F0] rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/20 text-sm"
                />
                <input
                  type="text"
                  placeholder="Postal Code"
                  required
                  className="w-full bg-[#F0F0F0] rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/20 text-sm"
                />
              </div>
            </div>

            <div className="mt-4">
              <h2 className="text-xl font-bold mb-4">Payment Details</h2>
              <div className="bg-[#F0F0F0] rounded-2xl p-4 md:p-6 flex flex-col gap-4">
                <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-200">
                  <input
                    type="radio"
                    name="payment"
                    id="card"
                    defaultChecked
                    className="w-4 h-4 accent-black"
                  />
                  <label htmlFor="card" className="font-medium text-sm">
                    Credit / Debit Card
                  </label>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl">
                  <input
                    type="radio"
                    name="payment"
                    id="paypal"
                    className="w-4 h-4 accent-black"
                  />
                  <label htmlFor="paypal" className="font-medium text-sm">
                    PayPal
                  </label>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-black text-white py-4 rounded-full font-medium text-lg hover:bg-gray-800 transition flex items-center justify-center gap-2 mt-6 disabled:opacity-70"
            >
              {isProcessing ? "Processing..." : `Pay $${total.toFixed(0)}`}
              {!isProcessing && <ArrowRight size={20} />}
            </button>
          </form>
        </div>

        {/* خلاصه سفارش (سمت راست) */}
        <div className="w-full lg:w-[400px] shrink-0 border border-gray-200 rounded-[20px] p-6 h-fit sticky top-24">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>

          <div className="flex flex-col gap-4 max-h-[300px] overflow-y-auto scrollbar-hide mb-4">
            {items.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex gap-3 items-center"
              >
                <div className="w-16 h-16 bg-[#F0EEED] rounded-lg overflow-hidden shrink-0">
                  <img
                    src={`item.thumbnail`}
                    alt={`item.title`}
                    className="w-full h-full object-contain p-1"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-sm line-clamp-1">{`item.title`}</h4>
                  <p className="text-xs text-gray-500">
                    Qty: {`item.quantity`} | Size: {`item.size`}
                  </p>
                </div>
                <span className="font-bold text-sm">
                  ${`item.price * item.quantity`}
                </span>
              </div>
            ))}
          </div>

          <hr className="border-gray-200 my-4" />

          <div className="flex flex-col gap-3 text-sm mb-4">
            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-bold">${subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Discount</span>
              <span className="font-bold text-[#FF3333]">
                -${discountAmount.toFixed(0)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Delivery</span>
              <span className="font-bold">${deliveryFee}</span>
            </div>
          </div>

          <hr className="border-gray-200 my-4" />

          <div className="flex justify-between items-center font-bold text-lg">
            <span>Total</span>
            <span>${total.toFixed(0)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
