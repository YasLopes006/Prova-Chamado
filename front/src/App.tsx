tsx
import { Link, Navigate, Route, Routes } from "react-router-dom";
import ChamadoListar from "./pages/chamado/listar";
import ChamadoCadastrar from "./pages/chamado/cadastrar";
import ChamadoAlterar from "./pages/chamado/alterar";
import ChamadoResolvidos from "./pages/chamado/resolvidos";
import ChamadoNaoResolvidos from "./pages/chamado/naoresolvidos";

function App() {
  return (
    <div>
      <nav>
        <Link to="/pages/chamado/listar">Listar</Link> |{" "}
        <Link to="/pages/chamado/cadastrar">Cadastrar</Link> |{" "}
        <Link to="/pages/chamado/alterar">Alterar</Link> |{" "}
        <Link to="/pages/chamado/resolvidos">Resolvidos</Link> |{" "}
        <Link to="/pages/chamado/naoresolvidos">Não resolvidos</Link>
      </nav>
      <Routes>
        <Route path="/pages/chamado/listar" element={<ChamadoListar />} />
        <Route path="/pages/chamado/cadastrar" element={<ChamadoCadastrar />} />
        <Route path="/pages/chamado/alterar" element={<ChamadoAlterar />} />
        <Route path="/pages/chamado/resolvidos" element={<ChamadoResolvidos />} />
        <Route
          path="/pages/chamado/naoresolvidos"
          element={<ChamadoNaoResolvidos />}
        />
        <Route path="*" element={<Navigate to="/pages/chamado/listar" />} />
      </Routes>
    </div>
  );
}

export default App;
