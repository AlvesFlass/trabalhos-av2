const form = document.getElementById("form");
const lista = document.getElementById("lista");
let feedbacks = [];

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const fb = {
    nome: nome.value,
    servico: servico.value,
    nota: nota.value,
    comentario: comentario.value
  };

  feedbacks.push(fb);
  atualizarTabela();
  form.reset();
});

function atualizarTabela() {
  lista.innerHTML = feedbacks.map(f => `
    <tr>
      <td>${f.nome}</td>
      <td>${f.servico}</td>
      <td>${f.nota}</td>
      <td>${f.comentario || "—"}</td>
    </tr>
  `).join("");
}
