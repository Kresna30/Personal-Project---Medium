import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import axios from "axios";
import { Form } from "../../components/Form";
import { baseUrl } from "../../constant/baseUrl";

export function EditCms() {
  const [form, setForm] = useState({
    title: "",
    content: "",
    imgUrl: "",
    categoryId: "",
  });
  const { id } = useParams();
  const navigate = useNavigate();

  // 1. Ambil artikel lama untuk mengisi form.
  async function fetchPost() {
    try {
      const { data } = await axios.get(`${baseUrl}/apis/blog/posts/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setForm({
        title: data.data.title,
        content: data.data.content,
        imgUrl: data.data.imgUrl ?? "",
        categoryId: data.data.categoryId,
      });
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchPost();
  }, [id]);

  // 2. Perbarui satu field, sama seperti di Create.
  function handleForm(value, fieldName) {
    setForm(previous => ({
      ...previous,
      [fieldName]: value,
    }));
  }

  // 3. Kirim nilai form ke endpoint PUT dengan ID yang sama.
  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await axios.put(
        `${baseUrl}/apis/blog/posts/${id}`,
        { ...form, categoryId: Number(form.categoryId) },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      navigate("/cms");
    } catch (error) {
      console.log(error);
    }
  }

  if (!form) return <p>Form artikel belum tersedia.</p>;

  return (
    <Form form={form} handleForm={handleForm} handleSubmit={handleSubmit} />
  );
}
