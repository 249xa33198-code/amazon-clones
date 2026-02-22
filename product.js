
const params = new URLSearchParams(window.location.search);
const productId = params.get('id');

// Fetch all products
fetch('data/products.json')
  .then(res => res.json())
  .then(products => {
    const product = products.find(p => p.id == productId);
    const container = document.getElementById('product-container');

    if(product){
      container.innerHTML = `
        <div class="card mb-4">
          <img src="${product.image}" class="card-img-top" alt="${product.name}">
          <div class="card-body">
            <h2>${product.name}</h2>
            <p>${product.description}</p>
            <h4>₹${product.price}</h4>
            <button class="btn btn-success" onclick="addToCart(${product.id})">Add to Cart</button>
          </div>
        </div>
      `;

    
      const recommendationsContainer = document.getElementById('recommendations');
      const recommended = products.filter(p => p.id != product.id)
                                  .sort(() => 0.5 - Math.random())
                                  .slice(0,3);

      recommended.forEach(prod => {
        const card = document.createElement('div');
        card.classList.add('col-md-4', 'mb-3');
        card.innerHTML = `
          <div class="card h-100">
            <img src="${prod.image}" class="card-img-top" alt="${prod.name}">
            <div class="card-body">
              <h5 class="card-title">${prod.name}</h5>
              <p class="card-text">₹${prod.price}</p>
              <a href="product.html?id=${prod.id}" class="btn btn-primary">View</a>
            </div>
          </div>
        `;
        recommendationsContainer.appendChild(card);
      });

    } else {
      container.innerHTML = '<p>Product not found.</p>';
    }
  });

// Function to add product to cart
function addToCart(id){
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existing = cart.find(item => item.id == id);
  if(existing){
    existing.quantity += 1;
  } else {
    cart.push({id: id, quantity: 1});
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  alert('Added to cart!');
}