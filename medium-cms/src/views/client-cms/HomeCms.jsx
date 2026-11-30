import { useEffect, useState } from "react";
import axios from "axios";
import Toastify from "toastify-js";
import { PostRow } from "../../components/Card";
import { baseUrl } from "../../constant/baseUrl";
import loadingGif from "../../assets/loading.svg";
import { Link } from "react-router";

const categories = [
  { label: "All", value: "" },
  { label: "Dev Tools", value: "dev-tools" },
  { label: "Comics", value: "Comics" },
  { label: "E-Commerce", value: "E-Commerce" },
  { label: "Architecture", value: "Architecture" },
  { label: "Competition", value: "Competition" },
  { label: "Career", value: "Career" },
  { label: "Database Management", value: "Database Management" },
  { label: "Programming Languages", value: "Programming Languages" },
  { label: "Software Testing", value: "Software Testing" },
  { label: "Virtual Reality", value: "Virtual Reality" },
];

export function HomeCms() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(0);
  const limit = 6;

  function handleCategory(value) {
    setCategory(value);
  } 

  function handlePagination() {
    const result = [];

    for (let i = 1; i <= totalPage; i++) {
      result.push(i);
    }

    return result;
  }

  function handlePrev() {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  }

  function handleNext() {
    if (currentPage < totalPage) {
      setCurrentPage(currentPage + 1);
    }
  }

  async function fetchPosts() {
    try {
      setLoading(true);

      const { data } = await axios.get(`${baseUrl}/apis/blog/posts`, {
        params: { i: category || undefined },
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setPosts(data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    try {
      await axios.delete(`${baseUrl}/apis/blog/posts/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      Toastify({
        text: "Artikel berhasil dihapus",
        duration: 3000,
        close: true,
        gravity: "bottom",
        position: "right",
        style: { background: "#008000" },
      }).showToast();

      if (currentPage > 1 && posts.length === 1) {
        handlePrev();
      } else {
        await fetchPosts();
      }
    } catch (error) {
      Toastify({
        text: error.response?.data?.message || "Gagal menghapus artikel.",
        duration: 3000,
        close: true,
        gravity: "bottom",
        position: "right",
        style: { background: "#FF0000" },
      }).showToast();
    }
  }

  useEffect(() => {
    fetchPosts();
  }, [category]);

  return (
    <main className="min-w-0 w-full p-4 md:p-6">
      <section id="product-section">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-4 pt-2">
          <h1 className="text-4xl font-light tracking-tight text-gray-900 md:text-5xl">
            All Articles
          </h1>

          <Link
            to="/create"
            className="rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Add Article
          </Link>
        </div>
        {/* FILTER KATEGORI */}
        <div className="flex flex-wrap gap-1 mb-5">
          {categories.map(item => (
            <button
              key={item.label}
              type="button"
              aria-pressed={category === item.value}
              onClick={() => handleCategory(item.value)}
              className="rounded-md px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-inset aria-pressed:bg-gray-900 aria-pressed:text-white aria-pressed:hover:bg-gray-900"
            >
              {item.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center w-full">
            <img src={loadingGif} alt="Memuat artikel..." className="w-1/4" />
          </div>
        ) : (
          <div className="w-full overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-600">
                  <th scope="col" className="px-4 py-3">
                    No.
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Title
                  </th>
                  <th scope="col" className="w-44 px-4 py-3">
                    Image
                  </th>
                  <th scope="col" className="w-64 px-4 py-3">
                    Content
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Category ID
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Author ID
                  </th>
                  <th scope="col" className="w-28 px-4 py-3">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody
                id="table-product"
                className="divide-y divide-gray-200 text-sm text-gray-700"
              >
                {posts.map((post, index) => (
                  <PostRow
                    key={post.id}
                    post={post}
                    number={(currentPage - 1) * limit + index + 1}
                    handleDelete={handleDelete}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* PAGINATION */}
        {!loading && totalPage > 1 && (
          <div className="flex items-center justify-between border-t border-gray-200 pt-6 mt-14 text-xs font-medium text-gray-600">
            <button
              type="button"
              className="border border-gray-300 px-3.5 py-2 rounded-lg hover:bg-gray-50 flex items-center gap-2"
              onClick={handlePrev}
              disabled={currentPage === 1}
            >
              ← Previous
            </button>

            <div className="hidden sm:flex items-center gap-1">
              {handlePagination().map(number => (
                <button
                  key={number}
                  type="button"
                  className={
                    number === currentPage
                      ? "w-8 h-8 rounded-lg bg-gray-900 text-white font-semibold"
                      : "w-8 h-8 rounded-lg hover:bg-gray-100"
                  }
                  onClick={() => setCurrentPage(number)}
                >
                  {number}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="border border-gray-300 px-3.5 py-2 rounded-lg hover:bg-gray-50 flex items-center gap-2"
              onClick={handleNext}
              disabled={currentPage === totalPage}
            >
              Next →
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
