import Navbar from "../../components/Navbar";
import { Form } from "../../components/Form";
import { useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import Toastify from "toastify-js";
import { baseUrl } from "../../constant/baseUrl";


export function Create() {
  const [form, setForm] = useState({
    title: "",
    content: "",
    imgUrl: "",
    categoryId: "",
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
        `${baseUrl}/apis/blog/posts`,
        { ...form, categoryId: Number(form.categoryId) },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );
      navigate("/cms");

    } catch (error) {
      Toastify({
        text: error.response?.data?.message || error.message,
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

  return (
    <Form form={form} handleForm={handleForm} handleSubmit={handleSubmit} />
  );
}
