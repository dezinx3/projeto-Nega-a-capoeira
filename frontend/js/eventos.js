fetch("http://localhost:3000/api/eventos")
  .then(res => res.json())
  .then(eventos => {
    const container = document.getElementById("listaEventos");

    eventos.forEach(e => {
      container.innerHTML += `
        <article class="card">
          <img src="${e.imagem}" width="250">
          <div>
            <h3>${e.titulo}</h3>
            <p><strong>Data:</strong> ${e.data}</p>
            <p><strong>Local:</strong> ${e.local}</p>
          </div>
        </article>
      `;
    });
  });
