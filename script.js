// 1. JavaScript Variables & Scope
function exploreVariableScope() {
    var canteen = "RGUKT";
    let quantity = 2;
    const gst = 5;
    quantity = 3;

    let blockMsg = "";
    if (true) {
        let discount = 50;
        blockMsg = `Inside block: discount = ${discount}`;
        console.log("Block scope discount:", discount);
    }

    const msg = `var canteen = "${canteen}" | let quantity = ${quantity} | const gst = ${gst}% | ${blockMsg}`;
    document.getElementById("varOutput").textContent = msg;
    console.log(msg);
}

// 2. JavaScript Functions
function calculateTotal(price, quantity) {
    return price * quantity;
}

function runDeclaration() {
    const total = calculateTotal(100, 2);
    const msg = `Function Declaration -> calculateTotal(100, 2) = ₹${total}`;
    document.getElementById("funcOutput").textContent = msg;
    console.log(msg);
}

const calculateDiscount = (amount) => amount * 0.10;

function runArrow() {
    const disc = calculateDiscount(500);
    const msg = `Arrow Function -> 10% discount on ₹500 = ₹${disc}`;
    document.getElementById("funcOutput").textContent = msg;
    console.log(msg);
}

// 3. JavaScript Events (Click & Input)
const mouseBtn = document.getElementById("mouseBtn");
if (mouseBtn) {
    mouseBtn.addEventListener("click", function () {
        document.getElementById("eventOutput").textContent = "Click event triggered!";
        console.log("Click event triggered!");
    });
}

const keyInput = document.getElementById("keyInput");
if (keyInput) {
    keyInput.addEventListener("input", function () {
        document.getElementById("eventOutput").textContent = `Input event: ${keyInput.value}`;
        console.log("Input value:", keyInput.value);
    });
}

// 4. JavaScript Event Triggers & Handling
const listenerBtn = document.getElementById("listenerBtn");
if (listenerBtn) {
    listenerBtn.addEventListener("click", function () {
        document.getElementById("triggerOutput").textContent = "addEventListener button clicked!";
        console.log("Added to cart");
    });
}

function autoAddFirstItem() {
    const firstBtn = document.querySelector(".add-btn");
    if (firstBtn) {
        firstBtn.click();
        document.getElementById("triggerOutput").textContent = "Auto Add to Cart triggered using click()!";
        console.log("Auto Add to Cart triggered via click()");
    }
}

// 5. JavaScript Popup Boxes
function showAlert() {
    alert("Order placed successfully!");
    document.getElementById("popupOutput").textContent = "Alert box displayed.";
}

function showConfirm() {
    const result = confirm("Do you want to place the order?");
    if (result) {
        document.getElementById("popupOutput").textContent = "Order confirmed.";
        console.log("Order confirmed");
    } else {
        document.getElementById("popupOutput").textContent = "Order cancelled.";
        console.log("Order cancelled");
    }
}

function showPrompt() {
    const name = prompt("Enter your name:");
    if (name) {
        document.getElementById("popupOutput").textContent = `Customer Name: ${name}`;
        console.log("Customer Name:", name);
    } else {
        document.getElementById("popupOutput").textContent = "No name entered.";
    }
}

// 6. Food Menu & Shopping Cart
let cart = [];

const searchBox = document.getElementById("searchBox");
if (searchBox) {
    searchBox.addEventListener("input", function () {
        const query = searchBox.value.toLowerCase();
        const cards = document.querySelectorAll("#menuContainer .card");
        cards.forEach((card) => {
            const name = card.getAttribute("data-name");
            card.style.display = name.includes(query) ? "flex" : "none";
        });
    });
}

function addToCart(itemName, price) {
    const existing = cart.find((item) => item.name === itemName);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ name: itemName, price: price, qty: 1 });
    }
    console.log("Item added to cart:", itemName, cart);
    renderCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart();
}

function renderCart() {
    const tbody = document.getElementById("cartBody");
    tbody.innerHTML = "";
    let subtotal = 0;

    cart.forEach((item, index) => {
        const itemSub = item.price * item.qty;
        subtotal += itemSub;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.name}</td>
            <td>₹${item.price}</td>
            <td>${item.qty}</td>
            <td>₹${itemSub}</td>
            <td><button onclick="removeFromCart(${index})">Remove</button></td>
        `;
        tbody.appendChild(row);
    });

    const gst = subtotal * 0.05;
    const discount = subtotal * 0.10;
    const finalTotal = subtotal + gst - discount;

    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("gst").textContent = gst.toFixed(2);
    document.getElementById("discount").textContent = discount.toFixed(2);
    document.getElementById("finalTotal").textContent = finalTotal.toFixed(2);

    console.log({ subtotal, gst, discount, finalTotal });
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    const result = confirm("Do you want to place the order?");
    if (result) {
        alert("Order placed successfully!");
        console.log("Order confirmed");
        cart = [];
        renderCart();
    } else {
        console.log("Order cancelled");
    }
}

VanillaTilt.init(document.querySelectorAll(".card"), {
    max: 25,        // max tilt rotation (degrees)
    speed: 300,    // speed of the enter/exit transition
    scale: 1.08,       // Zooms the card up by 8% on hover
    perspective: 600,
    glare: true,    // adds a subtle shine effect
    "max-glare": 0.4
});