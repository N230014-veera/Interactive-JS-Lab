// Variables - const (canteen name & GST/discount rates)
const CANTEEN_NAME = "RGUKT Canteen";
const GST_RATE = 0.05;
const DISCOUNT_RATE = 0.10;

// Variables - let (cart items & quantity)
let cart = [];
let totalCartQuantity = 0;

// IIFE - Initialize the application
(function () {
    console.log(CANTEEN_NAME + " Food Menu & Shopping Cart Initialized");
})();

// Function Declaration - Calculate item subtotal
function calculateSubtotal(price, quantity) {
    return price * quantity;
}

// Function Expression - Calculate GST
const calculateGST = function (amount) {
    return amount * GST_RATE;
};

// Arrow Function - Calculate discount
const calculateDiscount = (amount) => amount * DISCOUNT_RATE;

// Input Event (search) & Change Event (category filter)
document.getElementById("searchBox").addEventListener("input", filterMenu);
document.getElementById("categoryFilter").addEventListener("change", filterMenu);

function filterMenu() {
    const searchTerm = document.getElementById("searchBox").value.toLowerCase();
    const category = document.getElementById("categoryFilter").value;

    document.querySelectorAll(".card").forEach(function (card) {
        const name = card.getAttribute("data-name");
        const itemCategory = card.getAttribute("data-category");
        const matchesSearch = name.includes(searchTerm);
        const matchesCategory = category === "all" || itemCategory === category;

        card.style.display = matchesSearch && matchesCategory ? "block" : "none";
    });
}

// Click Event - Add item to cart
document.querySelectorAll(".add-cart-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        const itemName = this.getAttribute("data-item");
        const itemPrice = Number(this.getAttribute("data-price"));
        addToCart(itemName, itemPrice);
    });
});

// Programmatic click() - Automatically add an item
document.getElementById("autoAddBtn").addEventListener("click", function () {
    const firstAddBtn = document.querySelector(".add-cart-btn");
    if (firstAddBtn) {
        firstAddBtn.click();
    }
});

// Custom Events - Notify cart updates & order placement
document.getElementById("cart").addEventListener("itemAdded", function () {
    document.getElementById("cartNotification").textContent = "Cart updated!";
    console.log("Custom Event: itemAdded");
});

document.addEventListener("orderPlaced", function (event) {
    console.log("Custom Event: orderPlaced", event.detail);
});

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name: name, price: price, quantity: 1 });
    }

    document.getElementById("cart").dispatchEvent(new Event("itemAdded"));
    renderCart();
}

function changeQuantity(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    renderCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    renderCart();
}

function renderCart() {
    const cartBody = document.getElementById("cartBody");
    cartBody.innerHTML = "";

    let subtotal = 0;
    totalCartQuantity = 0;

    cart.forEach(function (item, index) {
        const itemSubtotal = calculateSubtotal(item.price, item.quantity);
        subtotal += itemSubtotal;
        totalCartQuantity += item.quantity;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.name}</td>
            <td>₹${item.price}</td>
            <td>
                <button onclick="changeQuantity(${index}, -1)">-</button>
                ${item.quantity}
                <button onclick="changeQuantity(${index}, 1)">+</button>
            </td>
            <td>₹${itemSubtotal}</td>
            <td><button onclick="removeItem(${index})">Remove</button></td>
        `;
        cartBody.appendChild(row);
    });

    const gstAmount = calculateGST(subtotal);
    const discountAmount = calculateDiscount(subtotal);
    const finalBill = subtotal + gstAmount - discountAmount;

    document.getElementById("totalQty").textContent = totalCartQuantity;
    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("gst").textContent = gstAmount.toFixed(2);
    document.getElementById("discount").textContent = discountAmount.toFixed(2);
    document.getElementById("finalTotal").textContent = finalBill.toFixed(2);

    if (cart.length === 0) {
        document.getElementById("cartNotification").textContent = "Your cart is empty.";
    }
}

// Popup Boxes: confirm(), prompt(), alert()
document.getElementById("placeOrderBtn").addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add food items first.");
        return;
    }

    const isConfirmed = confirm("Do you want to confirm and place your order?");
    if (!isConfirmed) {
        document.getElementById("cartNotification").textContent = "Order Cancelled.";
        return;
    }

    const customerName = prompt("Enter your name:");
    if (!customerName) {
        alert("Order cancelled because no customer name was entered.");
        return;
    }

    document.getElementById("customerBanner").textContent = "Last Order Placed By: " + customerName;

    const orderEvent = new CustomEvent("orderPlaced", {
        detail: { orderId: Math.floor(100 + Math.random() * 900), status: "Success" }
    });
    document.dispatchEvent(orderEvent);

    alert("Thank you, " + customerName + "! Order placed successfully.");

    cart = [];
    renderCart();
});