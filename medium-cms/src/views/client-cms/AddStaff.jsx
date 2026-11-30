import { useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import Toastify from "toastify-js";
import { baseUrl } from "../../constant/baseUrl";

export function AddStaff() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    phoneNumber: "",
    address: "",
  });
  const navigate = useNavigate();

  function handleForm(value, fieldName) {
    setForm(previous => ({
      ...previous,
      [fieldName]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await axios.post(
        `${baseUrl}/apis/auth/add-user`,
        new URLSearchParams({ ...form, role: "Staff" }),
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
        },
      );

      Toastify({
        text: "Staff berhasil ditambahkan boskuh",
        duration: 3000,
        gravity: "bottom",
        position: "right",
        style: { background: "#008000" },
      }).showToast();

      navigate("/cms");
    } catch (error) {
      Toastify({
        text: error.response?.data?.message || "Gagal menambahkan staff.",
        duration: 3000,
        gravity: "bottom",
        position: "right",
        style: { background: "#FF0000" },
      }).showToast();
    }
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-6 md:px-6 md:py-8">
      <section id="product-section">
        <header className="mb-6 border-b border-gray-200 pb-4 pt-2">
          <h1 className="text-2xl font-light tracking-tight text-gray-900 md:text-3xl">
            Add Staff
          </h1>
        </header>

        <div className="w-full rounded-lg border border-gray-200 bg-white shadow-xs">
          {/* onSubmit menjalankan handleSubmit saat form dikirim. */}
          <form
            id="product-form"
            className="w-full space-y-4 px-4 py-5 text-sm"
            onSubmit={handleSubmit}
          >
            <div>
              <label
                htmlFor="username"
                className="block font-medium text-gray-700"
              >
                Username
                <span className="text-red-600" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                id="username"
                type="text"
                placeholder="Enter your username here"
                required
                value={form.username}
                onChange={event => handleForm(event.target.value, "username")}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block font-medium text-gray-700"
              >
                Email
                <span className="text-red-600" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email here"
                required
                value={form.email}
                onChange={event => handleForm(event.target.value, "email")}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block font-medium text-gray-700"
              >
                Password
                <span className="text-red-600" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password here"
                required
                value={form.password}
                onChange={event => handleForm(event.target.value, "password")}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              />
            </div>

            <div>
              <label
                htmlFor="phoneNumber"
                className="block font-medium text-gray-700"
              >
                Phone Number
              </label>
              <input
                id="phoneNumber"
                type="tel"
                placeholder="Enter your number here (optional)"
                value={form.phoneNumber}
                onChange={event =>
                  handleForm(event.target.value, "phoneNumber")
                }
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              />
            </div>

            <div>
              <label
                htmlFor="address"
                className="block font-medium text-gray-700"
              >
                Address
              </label>
              <textarea
                id="address"
                rows={3}
                placeholder="Enter your address here (optional)"
                value={form.address}
                onChange={event => handleForm(event.target.value, "address")}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <Link
                to="/cms"
                className="rounded-full border border-gray-300 px-4 py-2.5 text-center font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="rounded-full bg-indigo-600 px-4 py-2.5 font-semibold text-white hover:bg-indigo-700"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
