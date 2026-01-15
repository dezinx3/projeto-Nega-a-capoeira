fetch("http://localhost:3000/api/projetos")
  .then(res => res.json())
  .then(projetos => {
    const container = document.getElementById("listaProjetos");

    projetos.forEach(p => {
      container.innerHTML += `
        <article class="card">
          <img src="${p.imagem}" width="250">
          <div>
            <h3>${p.nome}</h3>
            <p>${p.descricao}</p>
          </div>
        </article>
      `;
    });
  });
