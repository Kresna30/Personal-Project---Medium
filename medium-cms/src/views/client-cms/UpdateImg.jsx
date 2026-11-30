import { useNavigate, useParams } from "react-router";
import axios from "axios";
import { baseUrl } from "../../constant/baseUrl";

export function UploadImg() {
  const { id } = useParams();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    try {
      await axios.patch(`${baseUrl}/apis/blog/posts/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      navigate("/cms");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-6 md:px-6 md:py-8">
      <section id="product-section">
        <header className="mb-6 border-b border-gray-200 pb-4 pt-2">
          <h1 className="text-2xl font-light tracking-tight text-gray-900 md:text-3xl">
            Update Image
          </h1>
        </header>

        <section id="update-product-section" className="w-full px-4 py-5">
          <form
            id="register-form"
            className="w-full"
            encType="multipart/form-data"
            onSubmit={handleSubmit}
          >
            <h2 className="mb-5 text-3xl font-extrabold tracking-tight text-gray-900">
              Update Image
            </h2>

            <label htmlFor="inputGroupFile02" className="sr-only">
              Choose image
            </label>

            <input
              id="inputGroupFile02"
              name="file"
              type="file"
              accept="image/*"
              required
              className="block w-full min-w-0 cursor-pointer rounded-md border border-gray-300 bg-white text-base text-gray-900 file:mr-3 file:cursor-pointer file:border-0 file:border-r file:border-solid file:border-gray-300 file:bg-gray-50 file:px-4 file:py-3 hover:file:bg-gray-100"
            />

            <button
              type="submit"
              className="mt-8 w-full rounded-full bg-indigo-600 px-4 py-4 text-base font-bold text-white hover:bg-indigo-700"
            >
              Update Image
            </button>
          </form>
        </section>
      </section>
    </main>
  );
}
