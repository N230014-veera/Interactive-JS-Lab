// =====================================
// GLOBAL VARIABLES (const & let)
// =====================================
const CANTEEN_NAME = "RGUKT Canteen";
const GST_RATE = 0.05;
const DISCOUNT_RATE = 0.10;
let cart = [];
let totalCartQuantity = 0;

// =====================================
// IIFE - Initialize Application on Load
// =====================================
(function () {
    console.log(CANTEEN_NAME + " Application Initialized (IIFE)");
})();

// Window & Document Events
document.addEventListener("DOMContentLoaded", function () {
    console.log("DOMContentLoaded: Page is ready");
});

window.addEventListener("resize", function () {
    console.log("Window resized to: " + window.innerWidth + "x" + window.innerHeight);
});

window.addEventListener("scroll", function () {
    const topBtn = document.getElementById("topBtn");
    topBtn.style.display = window.scrollY > 150 ? "block" : "none";
});

// =====================================
// MODULE 1: VARIABLES & SCOPE
// =====================================
function exploreVariableScope() {
    var foodItem = "Veg Fried Rice";   // Function-scoped (var)
    let quantity = 2;                  // Block-scoped (let)
    const price = 80;                  // Constant (const)

    let output = `Global: ${CANTEEN_NAME} | var: ${foodItem} | let qty: ${quantity} | const price: ₹${price}`;

    // Block Scope
    if (true) {
        let discount = 50;
        const gst = 5;
        output += ` | Block Scope (discount: ₹${discount}, gst: ${gst}%)`;
        console.log("Block Scope:", discount, gst);
    }

    // Lexical Scope (nested functions)
    function outerCart() {
        let outerTotal = 500;
        function displayTotal() {
            output += ` | Lexical Scope Total: ₹${outerTotal}`;
            console.log("Lexical Scope Total:", outerTotal);
        }
        displayTotal();
    }
    outerCart();

    console.log(output);
    document.getElementById("varOutput").textContent = output;
}

// =====================================
// MODULE 2: JAVASCRIPT FUNCTIONS
// =====================================
// Function Declaration (with parameters & return value)
function calculateSubtotal(price, quantity) {
    return price * quantity;
}

// Function Expression (calculates GST)
const calculateGST = function (amount) {
    return amount * GST_RATE;
};

// Arrow Function (calculates discount)
const calculateDiscount = (amount) => amount * DISCOUNT_RATE;

// Function without parameters & without return value
function showWelcomeMessage() {
    console.log("Welcome to " + CANTEEN_NAME);
}

function executeDeclaration() {
    const result = calculateSubtotal(100, 2);
    document.getElementById("funcOutput").textContent =
        "Function Declaration: calculateSubtotal(100, 2) = ₹" + result;
    console.log("Function Declaration result:", result);
}

function executeExpression() {
    const gst = calculateGST(500);
    document.getElementById("funcOutput").textContent =
        "Function Expression: calculateGST(500) = ₹" + gst.toFixed(2);
    console.log("Function Expression GST:", gst);
}

function executeArrow() {
    const disc = calculateDiscount(500);
    document.getElementById("funcOutput").textContent =
        "Arrow Function: calculateDiscount(500) = ₹" + disc.toFixed(2);
    console.log("Arrow Function Discount:", disc);
}

// Anonymous Function as callback
document.getElementById("anonBtn").addEventListener("click", function () {
    showWelcomeMessage();
    document.getElementById("funcOutput").textContent =
        "Anonymous Function executed as button click callback!";
});

function executeIIFE() {
    (function () {
        document.getElementById("funcOutput").textContent =
            "IIFE executed immediately after definition!";
        console.log("IIFE executed");
    })();
}

// =====================================
// MODULE 3: JAVASCRIPT EVENTS
// =====================================
const mouseBtn = document.getElementById("mouseBtn");
const eventOutput = document.getElementById("eventOutput");

mouseBtn.addEventListener("click", () => {
    eventOutput.textContent = "Mouse Event: click";
    console.log("Mouse Event: click");
});
mouseBtn.addEventListener("dblclick", () => {
    eventOutput.textContent = "Mouse Event: dblclick (Item details displayed)";
});
mouseBtn.addEventListener("mouseover", () => {
    mouseBtn.style.backgroundColor = "#e67e22";
    eventOutput.textContent = "Mouse Event: mouseover";
});
mouseBtn.addEventListener("mouseout", () => {
    mouseBtn.style.backgroundColor = "#2c3e50";
    eventOutput.textContent = "Mouse Event: mouseout";
});
mouseBtn.addEventListener("mousedown", () => {
    eventOutput.textContent = "Mouse Event: mousedown";
});
mouseBtn.addEventListener("mouseup", () => {
    eventOutput.textContent = "Mouse Event: mouseup";
});

document.getElementById("keyInfoBtn").addEventListener("click", () => {
    eventOutput.textContent = "Type inside the keyboard input box below to see keydown/keyup events.";
});

document.getElementById("formInfoBtn").addEventListener("click", () => {
    eventOutput.textContent = "Click inside the name input and submit the form to test focus, blur, and submit.";
});

const keyInput = document.getElementById("keyInput");
keyInput.addEventListener("keydown", function (event) {
    eventOutput.textContent = "Keyboard Event: keydown -> " + event.key;
});
keyInput.addEventListener("keyup", function (event) {
    console.log("Keyboard Event: keyup ->", event.key);
});

const formNameInput = document.getElementById("formNameInput");
formNameInput.addEventListener("focus", function () {
    this.style.backgroundColor = "#fff3cd";
    eventOutput.textContent = "Form Event: focus";
});
formNameInput.addEventListener("blur", function () {
    this.style.backgroundColor = "white";
    eventOutput.textContent = "Form Event: blur";
});

document.getElementById("demoOrderForm").addEventListener("submit", function (event) {
    event.preventDefault();
    eventOutput.textContent = "Form Event: submit (Entered: " + (formNameInput.value || "Guest") + ")";
});

// =====================================
// MODULE 4: EVENT TRIGGERS & HANDLING
// =====================================
const triggerOutput = document.getElementById("triggerOutput");

function inlineTrigger() {
    triggerOutput.textContent = "Inline Event Handling executed!";
}

document.getElementById("domPropBtn").onclick = function () {
    triggerOutput.textContent = "DOM Event Property (onclick) executed!";
};

const triggerBtn = document.getElementById("triggerBtn");
function triggerHandler() {
    triggerOutput.textContent = "addEventListener() handler executed!";
}
triggerBtn.addEventListener("click", triggerHandler);

function removeTriggerListener() {
    triggerBtn.removeEventListener("click", triggerHandler);
    triggerOutput.textContent = "Event listener removed from 'Trigger Event' button.";
}

function autoAddToCart() {
    const firstAddBtn = document.querySelector(".add-cart-btn");
    if (firstAddBtn) {
        firstAddBtn.click(); // Programmatic click()
        triggerOutput.textContent = "Auto Add to Cart: click() triggered on Veg Fried Rice!";
    }
}

// Custom Events (itemAdded & orderPlaced)
document.getElementById("cart").addEventListener("itemAdded", function () {
    document.getElementById("cartNotification").textContent =
        "Cart updated! (Triggered via dispatchEvent - 'itemAdded')";
    console.log("Custom Event 'itemAdded': Cart updated");
});

document.addEventListener("orderPlaced", function (event) {
    triggerOutput.textContent =
        `CustomEvent 'orderPlaced': Order #${event.detail.orderId} - ${event.detail.status}`;
    console.log("CustomEvent received:", event.detail);
});

function generateCustomOrderEvent() {
    const orderEvent = new CustomEvent("orderPlaced", {
        detail: { orderId: 101, status: "Success" }
    });
    document.dispatchEvent(orderEvent);
}

// =====================================
// MODULE 5: POPUP BOXES
// =====================================
function demoAlert() {
    alert("Order placed successfully!");
}

function demoConfirm() {
    const result = confirm("Do you want to place the order?");
    document.getElementById("popupOutput").textContent = result ? "Order Confirmed" : "Order Cancelled";
}

function demoPrompt() {
    const customerName = prompt("Enter your name:");
    if (customerName) {
        document.getElementById("popupOutput").textContent = "Customer Name: " + customerName;
        document.getElementById("customerBanner").textContent = "Hello, " + customerName + "!";
    } else {
        document.getElementById("popupOutput").textContent = "Name input cancelled.";
    }
}

// =====================================
// MODULE 6: FOOD MENU & SHOPPING CART
// =====================================
// Search input event
document.getElementById("searchBox").addEventListener("input", filterMenu);
// Category change event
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

// Attach click event listeners to all Add to Cart buttons
document.querySelectorAll(".add-cart-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        const itemName = this.getAttribute("data-item");
        const itemPrice = Number(this.getAttribute("data-price"));
        addToCart(itemName, itemPrice);
    });
});

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name: name, price: price, quantity: 1 });
    }

    // Dispatch custom 'itemAdded' event on the cart
    const itemAddedEvent = new Event("itemAdded");
    document.getElementById("cart").dispatchEvent(itemAddedEvent);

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
        document.getElementById("cartNotification").textContent = "Your cart is currently empty.";
    }
}

function placeOrder() {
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

    document.getElementById("customerBanner").textContent =
        "Last Order Placed By: " + customerName;

    // Trigger CustomEvent for orderPlaced
    const orderEvent = new CustomEvent("orderPlaced", {
        detail: { orderId: Math.floor(100 + Math.random() * 900), status: "Success" }
    });
    document.dispatchEvent(orderEvent);

    alert("Thank you, " + customerName + "! Order placed successfully.");

    cart = [];
    renderCart();
}