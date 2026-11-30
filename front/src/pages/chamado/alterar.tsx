tsx
import { useEffect, useState } from "react";
import { api } from "../../services/api";
import type { Chamado } from "../../models/Chamado";

function ChamadoAlterar() {
  const [chamados, setChamados] = useState<Chamado[]>([]);
  const [id, setId] = useState("");

  function carregar() {
    api
      .get<Chamado[]>("/api/chamado/listar")
      .then((resposta) => setChamados(resposta.data));
  }

  useEffect(() => {
    carregar();
  }, []);

  function alterar() {
    api.patch(`/api/chamado/alterar/${id}`).then(() => carregar());
  }

  return (
    <div>
      <h1>Alterar status do chamado</h1>
      <select value={id} onChange={(e) => setId(e.target.value)}>
        <option value="">Selecione um chamado</option>
        {chamados.map((c) => (
          <option key={c.id} value={c.id}>
            {c.id} - {c.descricao} ({c.status})
          </option>
        ))}
      </select>
      <button onClick={alterar}>Avançar status</button>
    </div>
  );
}

export default ChamadoAlterar;
