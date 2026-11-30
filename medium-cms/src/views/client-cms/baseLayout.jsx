import { Navigate, Outlet } from "react-router";
import Navbar from "../../components/Navbar";

export default function BaseLayout() {
  if (!localStorage.getItem("token")) {
    return <Navigate to="/login" />;
  }

  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}
