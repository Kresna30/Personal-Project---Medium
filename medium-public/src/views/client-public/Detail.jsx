import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import axios from "axios"
import { baseUrl } from "../../constant/baseUrl"
import loadingGif from "../../assets/loading.svg"

export function Detail() {
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState("")
  const { id } = useParams()

  // Ambil satu artikel berdasarkan ID di URL /detail/:id.
  async function fetchPost() {
    try {
      setLoading(true)
      setErrorMessage("")

      const { data } = await axios.get(
        `${baseUrl}/apis/pub/blog/posts/${id}`,
      )

      setPost(data.data)
    } catch (error) {
      console.log(error.response)
    } finally {

      setLoading(false)
    }
  }

  // Ambil data saat halaman dibuka atau ID artikel berubah.
  useEffect(() => {
    fetchPost()
  }, [id])

  if (loading) {
    return (
      <div className="flex justify-center w-full" role="status">
        <img src={loadingGif} alt="Memuat artikel..." className="w-1/4" />
      </div>
    )
  }

  if (!post) {
    return <p>Artikel tidak ditemukan.</p>
  }

  return (
    <div className="max-w-8xl mx-auto">


      {/* Judul, tanggal, dan gambar dari API */}
      <section className="max-w-4xl mx-auto">
        <div className="text-center">
          <h1 className="font-bold text-3xl mt-14">{post.title}</h1>

          {post.createdAt && (
            <p className="text-s text-gray-900 mt-2">
              {new Date(post.createdAt).toLocaleDateString("id-ID")}
            </p>
          )}
        </div>

        <div className="mt-8 rounded-2xl">
          <img
            src={post.imgUrl}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Isi artikel dari API */}
      <section className="max-w-4xl mx-auto px-6 py-6 grid grid-cols-2">
        <article className="col-span-2 space-y-6 text-sm text-gray-600 leading-relaxed">
          <p className="whitespace-pre-line">{post.content}</p>
          <Link to="/">← Kembali ke Home</Link>
        </article>
      </section>
    </div>
  )
}