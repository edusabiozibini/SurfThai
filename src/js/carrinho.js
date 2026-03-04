document.addEventListener("DOMContentLoaded", function () {

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.getElementById("cart-container");
const cartTotal = document.getElementById("cart-total");
const emptyCart = document.getElementById("empty-cart");
const checkoutBtn = document.getElementById("checkout-btn");

function renderCart() {
  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    emptyCart.style.display = "block";
    cartTotal.innerText = "R$ 0,00";
    return;
  }

  emptyCart.style.display = "none";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <span>${item.name} - ${item.price.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
      })}</span>
      <div class="cart-actions">
        <button onclick="removeItem(${index})">Remover</button>
      </div>
    `;

    cartContainer.appendChild(div);
  });

  cartTotal.innerText = total.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

window.removeItem = function(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }

  let message = "🛒 *Pedido SurfThai*%0A%0A";
  let total = 0;

  cart.forEach(item => {
    message += `• ${item.name} - ${item.price.toFixed(2)}%0A`;
    total += item.price;
  });

  message += `%0A*Total:* R$ ${total.toFixed(2)}`;

  const phone = "55969805487"; // coloca seu número certo
  window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
});

renderCart();

});
