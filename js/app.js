const contenedor = document.getElementById("contenedor-tarjetas");

fetch("./js/productos.json")
  .then(response => response.json())
  .then(data => {
    data.forEach(prod => {
      contenedor.innerHTML += `
        <div class="card">
          <img src="${prod.img}">
          <h3>${prod.nombre}</h3>
          <p>$${prod.precio}</p>
          <button class="btn-agregar" data-id="${prod.id}">Agregar</button>
        </div>
      `;
    });

    // Activar botones de agregar
    document.querySelectorAll(".btn-agregar").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");

        const producto = data.find(p => p.id === id);

        import("./funcionesCarrito.js").then(module => {
          module.agregarAlCarrito(producto);
        });
      });
    });
  });
