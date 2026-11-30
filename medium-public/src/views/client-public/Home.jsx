import { useState, useEffect } from "react";
import axios from "axios";
import { baseUrl } from "../../constant/baseUrl";
import { Card } from "../../components/Card";
import loadingGif from "../../assets/loading.svg";

export function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [search, setSearch] = useState("");

  // untuk pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(0);
  const [submittedSearch, setSubmittedSearch] = useState("");

  // untuk sorting
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("DESC");

  function handleCategory(value) {
    setCategory(value);
    setCurrentPage(1);
  }

  function handleSort(event) {
    setSort(event.target.value);
    setCurrentPage(1);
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

  function handleSearch(event) {
    event.preventDefault();
    setSubmittedSearch(search.trim());
    setCurrentPage(1);
  }

  async function fetchPosts() {
    try {
      setLoading(true);
      setErrorMessage("");

      const { data } = await axios.get(
        `${baseUrl}/apis/pub/blog/posts?q=${submittedSearch}&i=${category}&limit=6&page=${currentPage}&sort=${sort}`,
      );

      setPosts(data.data);
      setTotalPage(data.meta?.totalPages ?? 0);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPosts();
  }, [currentPage, submittedSearch, category, sort]);

  return (
    <div>
      <header className="mx-auto max-w-3xl px-6 pb-20 text-center">
        <h1 className="m-10 mb-4 text-6xl font-bold tracking-tight text-gray-900">
          Medium
        </h1>
        <p>Jakarta’s cheat sheet for smart reads.</p>
      </header>

      <section className="flex flex-col p-5">
        <h2 className="mb-6 text-lg font-semibold">
          Our daily doses for your knowledge
        </h2>
        <div
          role="group"
          aria-label="Filter tickets by status"
          data-filter-group=""
          className="flex gap-1 mb-5"
        >
          <button
            type="button"
            aria-pressed={category === ""}
            onClick={() => handleCategory("")}
            className="rounded-md px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-inset aria-pressed:bg-gray-900 aria-pressed:text-white aria-pressed:hover:bg-gray-900"
          >
            All
          </button>

          {/* untuk sorting saya sengaja hanya ambil 10 ya ka */}
          <button
            type="button"
            aria-pressed={category === "dev-tools"}
            onClick={() => handleCategory("dev-tools")}
            className="rounded-md px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-inset aria-pressed:bg-gray-900 aria-pressed:text-white aria-pressed:hover:bg-gray-900"
          >
            Dev Tools
          </button>
          <button
            type="button"
            aria-pressed={category === "Comics"}
            onClick={() => handleCategory("Comics")}
            className="rounded-md px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-inset aria-pressed:bg-gray-900 aria-pressed:text-white aria-pressed:hover:bg-gray-900"
          >
            Comics
          </button>
          <button
            type="button"
            aria-pressed={category === "E-Commerce"}
            onClick={() => handleCategory("E-Commerce")}
            className="rounded-md px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-inset aria-pressed:bg-gray-900 aria-pressed:text-white aria-pressed:hover:bg-gray-900"
          >
            E-Commerce
          </button>
          <button
            type="button"
            aria-pressed={category === "Architecture"}
            onClick={() => handleCategory("Architecture")}
            className="rounded-md px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-inset aria-pressed:bg-gray-900 aria-pressed:text-white aria-pressed:hover:bg-gray-900"
          >
            Architecture
          </button>
          <button
            type="button"
            aria-pressed={category === "Competition"}
            onClick={() => handleCategory("Competition")}
            className="rounded-md px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-inset aria-pressed:bg-gray-900 aria-pressed:text-white aria-pressed:hover:bg-gray-900"
          >
            Competition
          </button>
          <button
            type="button"
            aria-pressed={category === "Career"}
            onClick={() => handleCategory("Career")}
            className="rounded-md px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-inset aria-pressed:bg-gray-900 aria-pressed:text-white aria-pressed:hover:bg-gray-900"
          >
            Career
          </button>
          <button
            type="button"
            aria-pressed={category === "Database Management"}
            onClick={() => handleCategory("Database Management")}
            className="rounded-md px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-inset aria-pressed:bg-gray-900 aria-pressed:text-white aria-pressed:hover:bg-gray-900"
          >
            Database Management
          </button>
          <button
            type="button"
            aria-pressed={category === "Programming Languages"}
            onClick={() => handleCategory("Programming Languages")}
            className="rounded-md px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-inset aria-pressed:bg-gray-900 aria-pressed:text-white aria-pressed:hover:bg-gray-900"
          >
            Programming Languages
          </button>
          <button
            type="button"
            aria-pressed={category === "Software Testing"}
            onClick={() => handleCategory("Software Testing")}
            className="rounded-md px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-inset aria-pressed:bg-gray-900 aria-pressed:text-white aria-pressed:hover:bg-gray-900"
          >
            Software Testing
          </button>
          <button
            type="button"
            aria-pressed={category === "Virtual Reality"}
            onClick={() => handleCategory("Virtual Reality")}
            className="rounded-md px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-inset aria-pressed:bg-gray-900 aria-pressed:text-white aria-pressed:hover:bg-gray-900"
          >
            Virtual Reality
          </button>
        </div>

        <form
          className="max-w-md border-1 border-black rounded-lg shadow-[2px_2px_0px_rgba(0,0,0,1)] mt-0 mb-6"
          onSubmit={handleSearch}
        >
          <div className="relative flex items-center w-full h-12 rounded-lg bg-white overflow-hidden">
            <div className="grid place-items-center h-full w-12 text-gray-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <input
              className="peer h-full w-full outline-none text-sm text-gray-800 pr-2"
              type="text"
              id="search"
              placeholder="Search your doses here.."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />
          </div>
        </form>

        {/* Searching fitur */}
        {loading ? (
          <div className="flex justify-center w-full" role="status">
            <img src={loadingGif} alt="Memuat artikel..." className="w-1/4" />
          </div>
        ) : errorMessage ? (
          <p role="alert">{errorMessage}</p>
        ) : posts.length === 0 ? (
          <p>Tidak ada artikel.</p>
        ) : (
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {posts.map(post => (
              <Card key={post.id} post={post} />
            ))}
          </div>
        )}
        {/* PAGINATION */}
        {totalPage > 1 && (
          <section>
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
          </section>
        )}
      </section>
    </div>
  );
}
