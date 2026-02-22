fetch('data/products.json')
  .then(res => res.json())
  .then(products => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartContainer = document.getElementById('cart-items');

    if(cart.length === 0){
      cartContainer.innerHTML = '<p>Your cart is empty.</p>';
      return;
    }

    let total = 0;
    cartContainer.innerHTML = ''; // clear previous

    cart.forEach((cartItem, index) => {
      const product = products.find(p => p.id == cartItem.id);
      if(product){
        total += product.price * cartItem.quantity;
        const card = document.createElement('div');
        card.classList.add('card', 'mb-2', 'p-2');
        card.innerHTML = `
          <div class="d-flex justify-content-between align-items-center">
            <div>
              <h5>${product.name}</h5>
              <p>₹${product.price} × ${cartItem.quantity}</p>
            </div>
            <div>
              <button class="btn btn-sm btn-warning me-2" onclick="increase(${index})">+</button>
              <button class="btn btn-sm btn-warning me-2" onclick="decrease(${index})">-</button>
              <button class="btn btn-sm btn-danger" onclick="removeItem(${index})">Remove</button>
            </div>
          </div>
        `;
        cartContainer.appendChild(card);
      }
    });

    cartContainer.innerHTML += `<h3>Total: ₹${total}</h3>`;

    // Functions to handle buttons
    window.increase = (i) => {
      cart[i].quantity += 1;
      localStorage.setItem('cart', JSON.stringify(cart));
      location.reload();
    };
    window.decrease = (i) => {
      if(cart[i].quantity > 1){
        cart[i].quantity -= 1;
      } else {
        cart.splice(i,1);
      }
      localStorage.setItem('cart', JSON.stringify(cart));
      location.reload();
    };
    window.removeItem = (i) => {
      cart.splice(i,1);
      localStorage.setItem('cart', JSON.stringify(cart));
      location.reload();
    };
  });