// Global Scope
const CANTEEN_NAME = "RGUKT Canteen";
const GST_RATE = 0.05;
let cart = [];

// IIFE to initialize the app on page load
(function () {
    console.log(CANTEEN_NAME + " Application Initialized");
})();

// --- MODULE 1: Variables & Scope ---
function exploreVariableScope() {
    var legacyItem = "Samosa";       // Function-scoped
    let tempQty = 2;                 // Block-scoped
    const fixedRate = 5;             // Constant

    let msg = `Global: ${CANTEEN_NAME} | var: ${legacyItem} | let: ${tempQty} | const: ${fixedRate}`;

    if (true) {
        let blockDiscount = 10;
        msg += ` | Block Scope discount: ₹${blockDiscount}`;
    }

    function outerCart() {
        let outerTotal = 500;
        function innerDisplay() {
            msg += ` | Lexical Scope total: ₹${outerTotal}`;
        }
        innerDisplay();
    }
    outerCart();

    console.log(msg);
    document.getElementById("varOutput").textContent = msg;
}

// --- MODULE 2: Functions ---
// Function Declaration (with parameters & return)
function calculateTotal(price, quantity) {
    return price * quantity;
}

// Function Expression
const calculateGST = function (amount) {
    return amount * GST_RATE;
};

// Arrow Function
const calculateDiscount = (amount) => amount * 0.10;

// Function without parameters / without return
function showWelcome() {
    console.log("Welcome to " + CANTEEN_NAME);
}

function runDeclaration() {
    const total = calculateTotal(100, 2);
    document.getElementById("funcOutput").textContent = "Function Declaration (100 * 2) = ₹" + total;
    console.log("Declaration total:", total);
}

function runExpression() {
    const gst = calculateGST(500);
    document.getElementById("funcOutput").textContent = "Function Expression GST on ₹500 = ₹" + gst;
    console.log("Expression GST:", gst);
}

function runArrow() {
    const disc = calculateDiscount(500);
    document.getElementById("funcOutput").textContent = "Arrow Function Discount on ₹500 = ₹" + disc;
    console.log("Arrow Discount:", disc);
}

// Anonymous Function Callback
document.getElementById("anonBtn").addEventListener("click", function () {
    document.getElementById("funcOutput").textContent = "Anonymous Function executed on button click!";
    console.log("Anonymous callback fired");
});

function runIIFE() {
    (function () {
        document.getElementById("funcOutput").textContent = "IIFE executed immediately!";
        console.log("IIFE executed");
    })();
}

// --- MODULE 3: Events ---
const mouseBtn = document.getElementById("mouseBtn");
const eventOut = document.getElementById("eventOutput");

mouseBtn.addEventListener("click", () => eventOut.textContent = "Mouse Event: click");
mouseBtn.addEventListener("dblclick", () => eventOut.textContent = "Mouse Event: dblclick");
mouseBtn.addEventListener("mouseover", () => {
    mouseBtn.style.backgroundColor = "#e67e22";
    eventOut.textContent = "Mouse Event: mouseover";
});
mouseBtn.addEventListener("mouseout", () => {
    mouseBtn.style.backgroundColor = "#2c3e50";
    eventOut.textContent = "Mouse Event: mouseout";
});

document.getElementById("keyInput").addEventListener("keydown", function (e) {
    eventOut.textContent = "Keyboard Event: keydown -> " + e.key;
});

const custInput = document.getElementById("custInput");
custInput.addEventListener("focus", () => custInput.style.backgroundColor = "#fff3cd");
custInput.addEventListener("blur", () => custInput.style.backgroundColor = "white");

document.getElementById("demoForm").addEventListener("submit", function (e) {
    e.preventDefault();
    eventOut.textContent = "Form Event: submit (Name: " + (custInput.value || "Guest") + ")";
});

// --- MODULE 4: Event Triggers & Handling ---
function inlineMsg() {
    document.getElementById("triggerOutput").textContent = "Inline Event Handling triggered!";
}

document.getElementById("propBtn").onclick = function () {
    document.getElementById("triggerOutput").textContent = "DOM Event Property (onclick) triggered!";
};

const listenerBtn = document.getElementById("listenerBtn");
function listenerAction() {
    document.getElementById("triggerOutput").textContent = "addEventListener() triggered!";
}
listenerBtn.addEventListener("click", listenerAction);

function removeDemoListener() {
    listenerBtn.removeEventListener("click", listenerAction);
    document.getElementById("triggerOutput").textContent = "Event listener removed from addEventListener Button.";
}

function autoAddFirstItem() {
    document.querySelector(".add-btn").click();
    document.getElementById("triggerOutput").textContent = "Programmatically triggered click() on Veg Fried Rice!";
}

document.addEventListener("orderPlaced", function (e) {
    document.getElementById("triggerOutput").textContent =
        `CustomEvent received: Order #${e.detail.orderId} (${e.detail.status})`;
});

function generateCustomEvent() {
    const orderEvent = new CustomEvent("orderPlaced", {
        detail: { orderId: 101, status: "Success" }
    });
    document.dispatchEvent(orderEvent);
}

// --- MODULE 5: Popup Boxes ---
function showAlert() {
    alert("Order placed successfully!");
}

function showConfirm() {
    const res = confirm("Do you want to place the order?");
    document.getElementById("popupOutput").textContent = res ? "Order Confirmed" : "Order Cancelled";
}

function showPrompt() {
    const name = prompt("Enter your name:");
    document.getElementById("popupOutput").textContent = name ? "Customer: " + name : "No name entered";
}

// --- MODULE 6: Food Menu & Shopping Cart ---
document.getElementById("searchBox").addEventListener("input", function () {
    const term = this.value.toLowerCase();
    document.querySelectorAll(".card").forEach(function (card) {
        const name = card.getAttribute("data-name");
        card.style.display = name.includes(term) ? "block" : "none";
    });
});

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ name, price, qty: 1 });
    }
    renderCart();
}

function updateQty(index, change) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    renderCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    renderCart();
}

function renderCart() {
    const body = document.getElementById("cartBody");
    body.innerHTML = "";
    let subtotal = 0;

    cart.forEach((item, index) => {
        const itemTotal = calculateTotal(item.price, item.qty);
        subtotal += itemTotal;
        body.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>₹${item.price}</td>
                <td>
                    <button onclick="updateQty(${index}, -1)">-</button>
                    ${item.qty}
                    <button onclick="updateQty(${index}, 1)">+</button>
                </td>
                <td>₹${itemTotal}</td>
                <td><button onclick="removeItem(${index})">Remove</button></td>
            </tr>`;
    });

    const gst = calculateGST(subtotal);
    const discount = calculateDiscount(subtotal);
    const finalTotal = subtotal + gst - discount;

    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("gst").textContent = gst.toFixed(2);
    document.getElementById("discount").textContent = discount.toFixed(2);
    document.getElementById("finalTotal").textContent = finalTotal.toFixed(2);
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    const ok = confirm("Confirm your order?");
    if (!ok) return;

    const customerName = prompt("Enter your name:") || "Guest";
    alert(`Thank you, ${customerName}! Your order has been placed.`);
    cart = [];
    renderCart();
}