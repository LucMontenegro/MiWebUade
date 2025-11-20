const libros = [
  { 
    id: 1, 
    nombre: "Meditaciones de Marco Aurelio", 
    precio: 10, 
    imagen: "https://http2.mlstatic.com/D_NQ_NP_2X_628893-MLU77718804987_072024-F.webp" 
  },

  { 
    id: 2, 
    nombre: "Pocus", 
    precio: 25, 
    imagen: "https://http2.mlstatic.com/D_NQ_NP_2X_669803-MLU78639589902_092024-F.webp" 
  },

  { 
    id: 3, 
    nombre: "Napoleón", 
    precio: 20, 
    imagen: "https://http2.mlstatic.com/D_NQ_NP_2X_676327-MLU74208609245_012024-F.webp" 
  },

  { 
    id: 4, 
    nombre: "El hombre en busca de la felicidad", 
    precio: 15, 
    imagen: "https://http2.mlstatic.com/D_NQ_NP_2X_816926-MLA49100730533_022022-F.webp" 
  },

  { 
    id: 5, 
    nombre: "Memento Mori Recuerda tu muerte ", 
    precio: 50, 
    imagen: "https://http2.mlstatic.com/D_NQ_NP_2X_750137-MLA85075120188_052025-F.webp" 
  },

  { 
    id: 6, 
    nombre: "La Metamorfosis", 
    precio: 40, 
    imagen:"https://http2.mlstatic.com/D_NQ_NP_2X_865936-MLA89971724348_082025-F.webp" 
  }
];


const productosContainer = document.getElementById("productos-container");
const carritoContainer = document.getElementById("carrito-container");
const favoritosContainer = document.getElementById("favoritos-container");
const totalElement = document.getElementById("total");

let carrito = [];

let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];


const animarTarjetas = function() {
  const tarjetas = document.querySelectorAll('.card');
  tarjetas.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('visible');
    }, index * 100);
  });
}

function renderProductos() {
  productosContainer.innerHTML = "";
  libros.forEach(prod => {
    
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}">
      <h3>${prod.nombre}</h3>
      <p>$${prod.precio.toFixed(2)}</p>
      <button onclick="agregarAlCarrito(${prod.id})">🛒 Agregar</button>
      <button onclick="agregarAFavoritos(${prod.id})">❤️ Favorito</button>`
    ;
    productosContainer.appendChild(card);
  });
  animarTarjetas(); 
}
function renderCarrito() {
  carritoContainer.innerHTML = "";
  let total = 0;
  carrito.forEach((item, index) => {
    total += item.precio;
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <h4>${item.nombre}</h4>
      <p>$${item.precio.toFixed(2)}</p>
      <button onclick="eliminarDelCarrito(${index})">Eliminar</button>
    `;
    carritoContainer.appendChild(div);
  });
  totalElement.textContent = `Total: $${total.toFixed(2)}`;
  animarTarjetas(); 
}
function renderFavoritos() {
  favoritosContainer.innerHTML = "";
  favoritos.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <img src="${item.imagen}" alt="${item.nombre}">
      <h4>${item.nombre}</h4>
      <p>$${item.precio.toFixed(2)}</p>
      <button onclick="eliminarDeFavoritos(${index})">Eliminar</button>
    `;
    favoritosContainer.appendChild(div);
  });
  animarTarjetas(); 
}
renderProductos();
renderCarrito();
renderFavoritos();

function agregarAlCarrito(id) {
  
  const producto = libros.find(p => p.id === id);
  carrito.push(producto);
  renderCarrito();
}
function eliminarDelCarrito(index) {
  
  carrito.splice(index, 1);
  renderCarrito();
}
function agregarAFavoritos(id) {

  const producto = libros.find(p => p.id === id);
  
  if (!favoritos.some(fav => fav.id === producto.id)) {
    favoritos.push(producto);
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
    renderFavoritos();
  }
}
function eliminarDeFavoritos(index) {
  
  favoritos.splice(index, 1);
  localStorage.setItem("favoritos", JSON.stringify(favoritos));
  renderFavoritos();
}

