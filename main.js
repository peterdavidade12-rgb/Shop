const product = [
    { id: 1, name: "T-shirt", price: 29.99, image: "images/tshirt.jpeg" },
    { id: 2, name: "Mug", price: 49.99, image: "images/mug.jpg" },
    { id: 3, name: "Notebook", price: 19.99, image: "images/notebook.jpg" },
];

const cart = [];

// Display products
function renderProducts() {
    const productContainer = document.getElementById("product");
    productContainer.innerHTML = "";

    product.forEach(item => {
        const productCard = `
            <div class="product-card">
                <img src="${item.image}" alt="${item.name}" class="product-images"/>
                <h3>${item.name}</h3>
                <p>GHc ${item.price.toFixed(2)}</p>
                <button onclick="addToCart(${item.id})">Add to cart</button>
            </div>
        `;
        productContainer.innerHTML += productCard;
    });
}

// Add items to cart
function addToCart(id) {
    const selected = product.find(item => item.id === id);
    cart.push(selected);
    renderCart();
}

// Show cart items
function renderCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        cartItems.innerHTML += `
            <p>${item.name} - GHc ${item.price.toFixed(2)}</p>
        `;
        total += item.price;
    });

    cartTotal.textContent = "Total: GHc " + total.toFixed(2);
}

renderProducts();
