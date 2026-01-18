const totalEl = document.querySelector(".total");
const productsContainer = document.querySelector(".list-products");

function updateTotal() {
  let total = 0;
  document.querySelectorAll(".card-body").forEach((card) => {
    const qty = Number(card.querySelector(".quantity").textContent);
    const price = Number(
      card.querySelector(".unit-price").textContent.replace("$", ""),
    );
    total += qty * price;
  });
  totalEl.textContent = `${total} $`;
}

productsContainer.addEventListener("click", (e) => {
  const cardBody = e.target.closest(".card-body");
  if (!cardBody) return;

  const qtyEl = cardBody.querySelector(".quantity");

  if (e.target.classList.contains("fa-plus-circle")) {
    qtyEl.textContent = Number(qtyEl.textContent) + 1;
    updateTotal();
  }

  if (e.target.classList.contains("fa-minus-circle")) {
    const q = Number(qtyEl.textContent);
    if (q > 0) qtyEl.textContent = q - 1;
    updateTotal();
  }

  if (e.target.classList.contains("fa-trash-alt")) {
    cardBody.remove();
    updateTotal();
  }

  if (e.target.classList.contains("fa-heart")) {
    e.target.classList.toggle("text-danger");
  }
});
