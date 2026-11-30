import { useState } from "react";
import axios from "axios";
import Toastify from "toastify-js";
import { baseUrl } from "../../constant/baseUrl";
import women from "../../assets/women.webp";
import { Navigate,useNavigate } from "react-router";

export function Login() {
  const [email, setEmail] = useState("") // utk simpan email dan password
  const [password, setPassword] = useState("") 
  const navigate = useNavigate() // utk navigasi page setelah submit

  async function handleLogin(event) {
    event.preventDefault() // utk cegah submit bawaan browser supaya ga ke refresh  
    try {
      const url = `${baseUrl}/apis/auth/login` // tampung url
      const { data } = await axios.post(url, { email, password }) // kirim email dan pass
      localStorage.setItem("token", data.data.token) //ambil token dari body respons dan simpan dengan key "token".

      Toastify({
        text: "Login Sukses Abangkuh",
        duration: 3000,
        newWindow: true,
        close: true,
        gravity: "bottom", // `top` or `bottom`
        position: "right", // `left`, `center` or `right`
        stopOnFocus: true, // Prevents dismissing of toast on hover
        style: {
          background: "#008000",
        },
        }).showToast();
        navigate("/cms")
    } catch (error) {
      Toastify({
        text: error.response.data.message,
        duration: 3000,
        newWindow: true,
        close: true,
        gravity: "bottom", // `top` or `bottom`
        position: "right", // `left`, `center` or `right`
        stopOnFocus: true, // Prevents dismissing of toast on hover
        style: {
          background: "#FF0000",
        },
        }).showToast();
    }
  }

  if (localStorage.getItem("token")) {
        Toastify({
            text: "Anda sudah berhasil login bosku",
            duration: 3000,
            newWindow: true,
            close: true,
            gravity: "bottom", // `top` or `bottom`
            position: "right", // `left`, `center` or `right`
            stopOnFocus: true, // Prevents dismissing of toast on hover
            style: {
                background: "#FF0000",
            },
        }).showToast();
        return <Navigate to="/cms" />
  }



  return (
    <>
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
        {/* KOLOM KIRI: IMAGE BANNER */}
        <div className="block h-64 lg:h-screen">
          <img
            src={women}
            alt="Read for Jakarta"
            className="w-full h-full object-cover"
          />
        </div>
        {/* KOLOM KANAN: FORM SIGN IN */}
        <div className="flex flex-col justify-between px-6 sm:px-14 md:px-20 py-10 bg-white">
          {/* Form Center */}
          <div className="w-full max-w-md mx-auto my-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-1.5">Sign In</h2>
            <p className="text-sm text-gray-400 mb-8">
              Please login to continue
            </p>

            {/* onSubmit untuk jalankan async  */}
            <form className="space-y-5" onSubmit={handleLogin}>
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-medium text-gray-700 mb-2"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  // Saat user mengetik, simpan nilai terbaru ke state email. */}
                  onChange={(event)=>setEmail(event.target.value)}
                  className="w-full px-4 py-3 text-sm text-gray-800 bg-gray-100/80 border border-transparent rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-none transition"
                />
              </div>
              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-xs font-medium text-gray-700 mb-2"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event)=>setPassword(event.target.value)}
                  className="w-full px-4 py-3 text-sm text-gray-800 bg-gray-100/80 border border-transparent rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-none transition"
                />
              </div>
              {/* Login Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-3 rounded-xl transition cursor-pointer"
                >
                  Login
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
