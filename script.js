const products = [
    {id: 1, name: "T-Shirt", price: 499},
    {id: 2, name: "Shoes", price: 1299},
    {id: 3, name: "Watch", price: 899},
    {id: 4, name: "Bag", price: 699},
];

let cart = [];

const productsDiv = document.getElementById('products');
const cartDiv = document.getElementById('cart');
const checkoutBtn = document.getElementById('checkoutBtn');

// Display products
function displayProducts() {
    productsDiv.innerHTML = "";
    products.forEach(product => {
        const div = document.createElement('div');
        div.className = "product";
        div.innerHTML = `
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productsDiv.appendChild(div);
    });
}

// Add to cart
function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    displayCart();
}

// Display cart
function displayCart() {
    cartDiv.innerHTML = "";
    cart.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = "cart-item";
        div.innerHTML = `
            <p>${item.name} - ₹${item.price}</p>
            <button onclick="removeFromCart(${index})">Remove</button>
        `;
        cartDiv.appendChild(div);
    });
}

// Remove from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    displayCart();
}

// Checkout
checkoutBtn.addEventListener('click', () => {
    if(cart.length === 0) {
        alert("Cart is empty!");
        return;
    }
    let total = cart.reduce((sum, item) => sum + item.price, 0);
    alert('Thank you for your purchase!\nTotal: ₹${total}');
    cart = [];
    displayCart();
});

// Initial load
displayProducts();