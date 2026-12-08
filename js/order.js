document.addEventListener("DOMContentLoaded", () => {

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("product");

  if (productId) {
    const radio = document.querySelector(`input[name="bouquet_type"][value="${productId}"]`);
    if (radio) radio.checked = true;
  }
});