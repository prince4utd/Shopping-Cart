// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  const products = document.querySelectorAll(".card-body");
  const totalPriceElement = document.querySelector(".total");

  // Function to update the grand total
  const updateTotalPrice = () => {
    let total = 0;
    document.querySelectorAll(".card-body").forEach((card) => {
      const unitPrice = parseFloat(card.querySelector(".unit-price").innerText.replace("$", ""));
      const quantity = parseInt(card.querySelector(".quantity").innerText);
      total += unitPrice * quantity;
    });
    totalPriceElement.innerText = `${total} $`;
  };

  products.forEach((product) => {
    const plusBtn = product.querySelector(".fa-plus-circle");
    const minusBtn = product.querySelector(".fa-minus-circle");
    const trashBtn = product.querySelector(".fa-trash-alt");
    const heartBtn = product.querySelector(".fa-heart");
    const quantitySpan = product.querySelector(".quantity");

    // Increment Quantity
    plusBtn.addEventListener("click", () => {
      quantitySpan.innerText = parseInt(quantitySpan.innerText) + 1;
      updateTotalPrice();
    });

    // Decrement Quantity
    minusBtn.addEventListener("click", () => {
      let q = parseInt(quantitySpan.innerText);
      if (q > 0) {
        quantitySpan.innerText = q - 1;
        updateTotalPrice();
      }
    });

    // Delete Item
    trashBtn.addEventListener("click", () => {
      product.closest(".card").remove(); // Removes the whole card container
      updateTotalPrice();
    });

    // Like Item (Toggle Color)
    heartBtn.addEventListener("click", () => {
      heartBtn.classList.toggle("text-danger"); // Requires Bootstrap or CSS for .text-danger
      // Or manually: heartBtn.style.color = heartBtn.style.color === 'red' ? 'black' : 'red';
    });
  });
});