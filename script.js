
const products = [
    { 
        id: 1, 
        name: "FANLIGHT DECO DOLL", 
        price: 99, 
        img: "images/FANLIGHT DECO DOLL.png"  
    },
    { 
        id: 2, 
        name: "MINI BROCHURE SET", 
        price: 69, 
        img: "images/MINI BROCHURE SET.png"  
    },
    { 
        id: 3, 
        name: "MONITOR JUNIOR DOLL", 
        price: 129, 
        img: "images/MONITOR JUNIOR DOLL.png"     
    },
    { 
        id: 4, 
        name: "RED HARE JUNIOR DOLL KEYRING", 
        price: 129, 
        img: "images/RED HARE JUNIOR DOLL KEYRING.png" 
    }
];

let cart = [];

function renderProducts() {
    const list = document.getElementById('product-list');
    list.innerHTML = ''; // clear existing products //
    
    products.forEach(product => {
        const div = document.createElement('div');
        div.className = 'product-card';
        div.innerHTML = `
            <div class="img-placeholder">
                <img src="${product.img}" alt="${product.name}" style="width:100%; height:100%; object-fit:cover; border-radius:8px;">
            </div>
            <h3>${product.name}</h3>
            <p style="color: #666;">Price: ¥${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        list.appendChild(div);
    });
}


function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function changeQuantity(id, delta) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) removeFromCart(id);
        else updateCart();
    }
}

function updateCart() {
    const tbody = document.getElementById('cart-items');
    const totalEl = document.getElementById('total-price');
    tbody.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        tbody.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>¥${item.price}</td>
                <td>
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span style="margin: 0 10px">${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </td>
                <td><button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button></td>
            </tr>
        `;
    });
    totalEl.innerText = total;
}

renderProducts();