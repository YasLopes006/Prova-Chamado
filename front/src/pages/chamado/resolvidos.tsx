tsx
import TabelaChamados from "../../components/TabelaChamados";

function ChamadoResolvidos() {
  return (
    <TabelaChamados titulo="Chamados resolvidos" rota="/api/chamado/resolvidos" />
  );
}
export default ChamadoResolvidos;