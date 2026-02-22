let allProducts = []; // store all products globally

fetch('data/products.json')
  .then(res => res.json())
  .then(products => {
    allProducts = products;
    displayProducts(products);
  });

function displayProducts(products) {
  const productList = document.getElementById('product-list');
  productList.innerHTML = ''; // clear previous
  products.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('col-md-3', 'mb-4');
    card.innerHTML = `
      <div class="card h-100">
        <img src="${product.image}" class="card-img-top" alt="${product.name}">
        <div class="card-body">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text">₹${product.price}</p>
          <a href="product.html?id=${product.id}" class="btn btn-primary">View</a>
        </div>
      </div>
    `;
    productList.appendChild(card);
  });
}

// Search functionality
const searchInput = document.getElementById('search-input');
searchInput.addEventListener('input', (e) => {
  const term = e.target.value.toLowerCase();
  const filtered = allProducts.filter(p => p.name.toLowerCase().includes(term));
  displayProducts(filtered);
});