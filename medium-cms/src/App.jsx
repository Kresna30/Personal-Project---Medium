import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { AddStaff } from "./views/client-cms/AddStaff";
import BaseLayout from "./views/client-cms/baseLayout";
import { Create } from "./views/client-cms/Create";
import { EditCms } from "./views/client-cms/EditCms";
import { HomeCms } from "./views/client-cms/HomeCms";
import { HomeCtg } from "./views/client-cms/HomeCtg";
import { Login } from "./views/client-cms/Login";
import { UploadImg } from "./views/client-cms/UpdateImg";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/cms" replace />} />
        <Route path="/login" element={<Login />} />
        <Route element={<BaseLayout />}>
          <Route path="/cms" element={<HomeCms />} />
          <Route path="/listofcategories" element={<HomeCtg />} />
          <Route path="/create" element={<Create />} />
          <Route path="/edit/:id" element={<EditCms />} />
          <Route path="/updateimage/:id" element={<UploadImg />} />
          <Route path="/users/add" element={<AddStaff />} />
          <Route path="/articles" element={<Navigate to="/cms" replace />} />
        </Route>
        <Route path="*" element={<p className="p-6">Page not found.</p>} />
      </Routes>
    </BrowserRouter>
  );
}
