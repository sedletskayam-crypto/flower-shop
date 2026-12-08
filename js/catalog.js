let allProducts = [];

async function loadCatalog() {
  try {
    const response = await fetch("data/catalog.json");
    if (!response.ok) throw new Error("Ошибка загрузки каталога");
    allProducts = await response.json();
    renderCatalog();
  } catch (error) {
    console.error(error);
    document.getElementById("catalogContainer").innerHTML =
      '<p class="text-danger text-center">Не удалось загрузить каталог.</p>';
  }
}

function renderCatalog() {
  const container = document.getElementById("catalogContainer");
  const sortType = document.querySelector('input[name="sortType"]:checked').value;

  let products = allProducts.slice();

  if (sortType === "price") {
    products.sort((a, b) => a.price - b.price);
  } else {
    products.sort((a, b) => {
      const nameA = a.name.toUpperCase();
      const nameB = b.name.toUpperCase();
      if (nameA < nameB) {
        return -1;
      }
      if (nameA > nameB) {
        return 1;
      }
      return 0;
    });
  }

  container.innerHTML = "";

  for (let i = 0; i < products.length; i++) {
    let product = products[i];
    container.innerHTML += `
      <div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
        <div class="card product-card h-100">
          <img src="${product.image}" alt="${product.name}">
          <div class="card-body">
            <h5 class="card-title">${product.name}</h5>
            <p class="card-text">${product.description}</p>
            <p class="card-text"><small class="text-muted">${product.size}</small></p>
            <p class="price">${product.price} ₽</p>
            <a href="order.html?product=${product.id}" class="btn btn-flower w-100">Заказать</a>
          </div>
        </div>
      </div>
    `;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadCatalog();
  document.querySelectorAll('input[name="sortType"]').forEach((radio) => {
    radio.addEventListener("change", renderCatalog);
  });
});