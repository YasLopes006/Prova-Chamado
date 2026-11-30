tsx
import TabelaChamados from "../../components/TabelaChamados";

function ChamadoListar() {
  return <TabelaChamados titulo="Todos os chamados" rota="/api/chamado/listar" />;
}

export default ChamadoListar;