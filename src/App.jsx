import { BrowserRouter, Routes, Route } from "react-router-dom";

import Splash from "./pages/Splash/Splash";
import Welcome from "./pages/Welcome/Welcome";
import Login from "./pages/Login/Login";
import Cadastro from "./pages/Cadastro/Cadastro";
import Comerciante from "./pages/Comerciante/Comerciante";
import Produtos from "./pages/Produtos/Produtos";
import CadastroProduto from "./pages/CadastroProduto/CadastroProduto";
import Cardapio from "./pages/Cardapio/Cardapio";
import Catalogo from "./pages/Catalogo/Catalogo";
import Estabelecimento from "./pages/Estabelecimento/Estabelecimento";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Splash />} />

        <Route path="/welcome" element={<Welcome />} />

        <Route path="/login" element={<Login />} />

        <Route path="/cadastro" element={<Cadastro />} />

        <Route
          path="/comerciante"
          element={<Comerciante />}
        />

        <Route
          path="/produtos"
          element={<Produtos />}
        />

        <Route
          path="/cadastro-produto"
          element={<CadastroProduto />}
        />

        <Route
          path="/cardapio"
          element={<Cardapio />}
        />

        <Route
          path="/catalogo"
          element={<Catalogo />}
        />

        <Route
          path="/estabelecimento"
          element={<Estabelecimento />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;