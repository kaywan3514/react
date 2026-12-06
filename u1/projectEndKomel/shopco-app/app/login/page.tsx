//! کامپوننت لاگین ::
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import Link from "next/link";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await loginUser(username, password);
      login(data);
      router.push("/");
    } catch (err: any) {
      setError("Invalid credentials. (Hint: emilys / emilyspass)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12 transition-colors">
      <div className="w-full max-w-[400px]">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black uppercase mb-2 text-black dark:text-white">
            Welcome Back
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Log in to your SHOP.CO account
          </p>
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-900/30 text-red-500 p-3 rounded-xl text-sm mb-6 text-center transition-colors">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="relative">
            <Mail
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
              size={20}
            />
            {/* 👇 فیلدهای فرم برای تم تاریک 👇 */}
            <input
              type="text"
              placeholder="Username (emilys)"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full py-3.5 pl-12 pr-4 text-sm outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 transition"
            />
          </div>
          <div className="relative">
            <Lock
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
              size={20}
            />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password (emilyspass)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full py-3.5 pl-12 pr-12 text-sm outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 transition"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-black dark:hover:text-white"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black dark:bg-white text-white dark:text-black py-4 rounded-full font-medium mt-2 hover:bg-gray-800 dark:hover:bg-gray-200 transition disabled:opacity-70 flex justify-center"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

// !----------------------------------------------------------------
// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { loginUser } from "@/lib/api";
// import { useAuthStore } from "@/store/authStore";
// import Link from "next/link";
// import { Eye, EyeOff, Lock, Mail } from "lucide-react";

// export default function LoginPage() {
//   const router = useRouter();
//   const login = useAuthStore((state) => state.login);

//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const data = await loginUser(username, password);
//       login(data); // ذخیره اطلاعات در Zustand
//       router.push("/"); // هدایت به صفحه اصلی
//     } catch (err: any) {
//       setError(
//         "نام کاربری یا رمز عبور اشتباه است. (راهنما: emilys / emilyspass)",
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
//       <div className="w-full max-w-[400px]">
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-black uppercase mb-2">Welcome Back</h1>
//           <p className="text-gray-500 text-sm">
//             Log in to your SHOP.CO account
//           </p>
//         </div>

//         {error && (
//           <div className="bg-red-50 text-red-500 p-3 rounded-xl text-sm mb-6 text-center">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleLogin} className="flex flex-col gap-4">
//           {/* Username */}
//           <div className="relative">
//             <Mail
//               className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
//               size={20}
//             />
//             <input
//               type="text"
//               placeholder="Username (emilys)"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               required
//               className="w-full bg-[#F0F0F0] rounded-full py-3.5 pl-12 pr-4 text-sm outline-none focus:ring-2 focus:ring-black/10 transition"
//             />
//           </div>

//           {/* Password */}
//           <div className="relative">
//             <Lock
//               className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
//               size={20}
//             />
//             <input
//               type={showPassword ? "text" : "password"}
//               placeholder="Password (emilyspass)"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               className="w-full bg-[#F0F0F0] rounded-full py-3.5 pl-12 pr-12 text-sm outline-none focus:ring-2 focus:ring-black/10 transition"
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
//             >
//               {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//             </button>
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-black text-white py-4 rounded-full font-medium mt-2 hover:bg-gray-800 transition disabled:opacity-70 flex justify-center cursor-pointer"
//           >
//             {loading ? "Logging in..." : "Login"}
//           </button>
//         </form>

//         <p className="text-center text-sm text-gray-500 mt-6">
//           Don't have an account?{" "}
//           <Link href="#" className="text-black font-bold hover:underline">
//             Sign Up
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }
