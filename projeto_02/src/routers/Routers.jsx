import { Route, Routes } from "react-router-dom";
import Layouts from "../layouts/Layouts";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Produtos from "../pages/Produtos";
import Contato from "../pages/Contato";

const Routers = () => {
  return (
    <Routes>
      <Route element={<Layouts />}>
        <Route path="/" element={<Home />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
    </Routes>
  );
};

export default Routers;
