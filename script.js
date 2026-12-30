// --- Search Filter ---
const searchBox = document.getElementById("searchBox");
const cards = document.querySelectorAll(".card");

searchBox.addEventListener("input", function () {
    const query = searchBox.value.toLowerCase().trim();
    cards.forEach((card) => {
        const name = card.getAttribute("data-name");
        card.style.display = name.includes(query) ? "flex" : "none";
    });
});

// --- Shopping Cart Logic ---
let cart = [];

function addToCart(itemName, price) {
    const existingItem = cart.find((item) => item.name === itemName);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ name: itemName, price: price, qty: 1 });
    }
    renderCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart();
}

function renderCart() {
    const cartBody = document.getElementById("cartBody");
    cartBody.innerHTML = "";

    let subtotal = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.name}</td>
            <td>₹${item.price}</td>
            <td>${item.qty}</td>
            <td>₹${itemTotal}</td>
            <td><button onclick="removeFromCart(${index})">Remove</button></td>
        `;
        cartBody.appendChild(row);
    });

    const gst = subtotal * 0.05;
    const discount = subtotal * 0.10;
    const finalTotal = subtotal + gst - discount;

    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("gst").textContent = gst.toFixed(2);
    document.getElementById("discount").textContent = discount.toFixed(2);
    document.getElementById("finalTotal").textContent = finalTotal.toFixed(2);
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add some food items first.");
        return;
    }
    const finalBill = document.getElementById("finalTotal").textContent;
    alert("Order placed successfully!\nFinal Bill: ₹" + finalBill);
    cart = [];
    renderCart();
}

// --- Vanilla Tilt.js (3D Hover Effect on Food Cards) ---
if (typeof VanillaTilt !== "undefined") {
    VanillaTilt.init(document.querySelectorAll(".card"), {
        max: 25,
        speed: 300,
        scale: 1.08,
        perspective: 600,
        glare: true,
        "max-glare": 0.4
    });
}

// --- Typewriter.js (Animated Header Subtitle) ---
const typingElement = document.getElementById("typing-text");
if (typeof Typewriter !== "undefined" && typingElement) {
    const typewriter = new Typewriter(typingElement, {
        loop: true,
        delay: 60
    });

    typewriter
        .typeString("Today's Special: Chicken Biryani")
        .pauseFor(1800)
        .deleteAll()
        .typeString("Fresh Veg Fried Rice Ready!")
        .pauseFor(1800)
        .deleteAll()
        .typeString("Fast Pickup • 10% Student Discount")
        .pauseFor(1800)
        .start();
}

// 2. Food cards enter slowly, one by one
    gsap.fromTo(".card",
        { y: 40, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 1.0,      // How long each card takes to animate (1 second)
            delay: 0.4,         // Wait 0.4s after reload before the 1st card starts
            stagger: 0.35,      // Gap between each card (0.35s = clearly one by one)
            ease: "power2.out",
            clearProps: "transform,opacity"
        }
    );

    