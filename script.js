const boton = document.querySelector(".header__logo");
const boton1 = document.querySelector(".menu__close");
const menu = document.querySelector(".menu__playable");

boton.addEventListener("click", function() {
    menu.classList.toggle("activo");
  });

boton1.addEventListener("click", function() {
    menu.classList.toggle("activo");
  });

//----------------------------------------------------
const shopping_cart = document.querySelector(".header__icon");
const cart = document.querySelector(".shopping__cart");
const contadorCarrito = document.getElementById("contadorCarrito");

shopping_cart.addEventListener("click",function(){
    cart.classList.toggle("activo");
})


const botones = document.querySelectorAll(".products__btn");
const listaCarrito = document.getElementById("listaCarrito");

let contador = 0;

botones.forEach((boton) => {
  boton.addEventListener("click", () => {

    const producto = boton.closest(".products__item");

    const imagenSrc = producto.querySelector(".products__img").src;
    const nombre = producto.querySelector(".products__title").textContent;

    const li = document.createElement("li");

    li.innerHTML = `
      <div class="carrito__item">
        <img src="${imagenSrc}">
        <p>${nombre}</p>
        <button class="btn-eliminar">BORRAR</button>
      </div>
    `;
    contador++;
    contadorCarrito.textContent = contador;

    li.querySelector(".btn-eliminar").addEventListener("click", () => {
      li.remove();
      contador--;
      contadorCarrito.textContent = contador;
    });

    listaCarrito.appendChild(li);
  });
});
