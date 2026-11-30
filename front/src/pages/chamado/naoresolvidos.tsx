tsx
import TabelaChamados from "../../components/TabelaChamados";

function ChamadoNaoResolvidos() {
  return (
    <TabelaChamados
      titulo="Chamados não resolvidos"
      rota="/api/chamado/naoresolvidos"
    />
  );
}

export default ChamadoNaoResolvidos;
