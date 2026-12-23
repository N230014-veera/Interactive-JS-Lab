    // Fixed application values are stored using const.
    const canteenName = "Campus Canteen";
    const gstRate = 0.05;

    // Food menu data.
    const foodItems = [
        { id: 1, name: "Veg Fried Rice", price: 80, image: "images/fried-rice.jfif", description: "Fresh vegetables and rice" },
        { id: 2, name: "Chicken Biryani", price: 150, image: "images/biryani.jfif", description: "Flavourful chicken biryani" },
        { id: 3, name: "Masala Dosa", price: 60, image: "images/dosa.jfif", description: "Crispy dosa with masala" },
        { id: 4, name: "Sandwich", price: 50, image: "images/sandwich.jfif", description: "Grilled vegetable sandwich" },
        { id: 5, name: "Fresh Juice", price: 40, image: "images/juice.jfif", description: "Refreshing seasonal juice" }
    ];

    // let is used because the cart changes while the application runs.
    let cart = [];

    // IIFE: runs immediately and initializes the application.
    (function initializeCanteen() {
        console.log(canteenName + " initialized");
        displayFoodItems(foodItems);
        updateCart();
    })();

    // Display menu cards on the page.
    function displayFoodItems(items) {
        const foodMenu = document.getElementById("foodMenu");
        foodMenu.innerHTML = "";

        if (items.length === 0) {
            foodMenu.innerHTML = '<p class="no-results">No food items found.</p>';
            return;
        }

        items.forEach(function(item) {
            const card = document.createElement("div");
            card.className = "food-card";

            card.innerHTML = `
                <div class="food-image-box"><img class="food-image" src="${item.image}" alt="${item.name}" onload="this.parentElement.classList.add('has-image')" onerror="this.style.display='none'"></div>
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="food-card-bottom">
                    <span class="price">₹${item.price}</span>
                    <button class="add-button" type="button">Add to cart</button>
                </div>
            `;

            // Click event: add the selected item to the cart.
            card.querySelector(".add-button").addEventListener("click", function() {
                addToCart(item.id);
            });

            // Mouse events: show a small description in the status area.
            card.addEventListener("dblclick", function() {
                document.getElementById("statusMessage").textContent =
                    item.name + " costs ₹" + item.price + ".";
            });

            foodMenu.appendChild(card);
        });
    }

    // Function declaration: accepts parameters and returns item subtotal.
    function calculateItemSubtotal(price, quantity) {
        return price * quantity;
    }

    // Function expression: calculates GST.
    const calculateGST = function(amount) {
        return amount * gstRate;
    };

    // Arrow function: gives 10% discount when subtotal is ₹300 or more.
    const calculateDiscount = (amount) => {
        return amount >= 300 ? amount * 0.10 : 0;
    };

    // Add an item. If it is already in the cart, increase its quantity.
    function addToCart(itemId) {
        const selectedItem = foodItems.find(function(item) {
            return item.id === itemId;
        });

        const existingItem = cart.find(function(item) {
            return item.id === itemId;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                id: selectedItem.id,
                name: selectedItem.name,
                price: selectedItem.price,
                quantity: 1
            });
        }

        updateCart();

        // Custom event: announce that the cart has changed.
        document.dispatchEvent(new CustomEvent("cartUpdated", {
            detail: { itemName: selectedItem.name }
        }));
    }

    // Change quantity using plus/minus buttons or the number input.
    function changeQuantity(itemId, newQuantity) {
        const cartItem = cart.find(function(item) {
            return item.id === itemId;
        });

        if (!cartItem) return;

        if (newQuantity <= 0) {
            removeItem(itemId);
        } else {
            cartItem.quantity = newQuantity;
            updateCart();
        }
    }

    // Remove one item completely from the cart.
    function removeItem(itemId) {
        cart = cart.filter(function(item) {
            return item.id !== itemId;
        });
        updateCart();
    }

    // Refresh cart rows, item count and bill totals.
    function updateCart() {
        const cartItems = document.getElementById("cartItems");
        cartItems.innerHTML = "";

        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-message">Your cart is empty. Add something tasty!</p>';
        }

        cart.forEach(function(item) {
            const row = document.createElement("div");
            row.className = "cart-row";

            row.innerHTML = `
                <div class="cart-food-name">
                    ${item.name}
                    <span class="cart-food-price">₹${item.price} each</span>
                </div>
                <div class="quantity-control">
                    <button class="minus-button" type="button" aria-label="Decrease quantity">−</button>
                    <input class="quantity-input" type="number" min="1" value="${item.quantity}" aria-label="Quantity for ${item.name}">
                    <button class="plus-button" type="button" aria-label="Increase quantity">+</button>
                </div>
                <strong>₹${calculateItemSubtotal(item.price, item.quantity).toFixed(2)}</strong>
                <button class="remove-button" type="button">Remove</button>
            `;

            row.querySelector(".minus-button").addEventListener("click", function() {
                changeQuantity(item.id, item.quantity - 1);
            });

            row.querySelector(".plus-button").addEventListener("click", function() {
                changeQuantity(item.id, item.quantity + 1);
            });

            // Change event: update the cart when the number input changes.
            row.querySelector(".quantity-input").addEventListener("change", function(event) {
                const quantity = Number(event.target.value);
                changeQuantity(item.id, quantity);
            });

            row.querySelector(".remove-button").addEventListener("click", function() {
                removeItem(item.id);
            });

            cartItems.appendChild(row);
        });

        // Calculate the subtotal of all cart items.
        let subtotal = 0;
        cart.forEach(function(item) {
            subtotal += calculateItemSubtotal(item.price, item.quantity);
        });

        const discount = calculateDiscount(subtotal);
        const taxableAmount = subtotal - discount;
        const gst = calculateGST(taxableAmount);
        const grandTotal = taxableAmount + gst;

        document.getElementById("cartCount").textContent =
            cart.reduce(function(total, item) {
                return total + item.quantity;
            }, 0);

        document.getElementById("subtotal").textContent = "₹" + subtotal.toFixed(2);
        document.getElementById("discount").textContent = "- ₹" + discount.toFixed(2);
        document.getElementById("gst").textContent = "₹" + gst.toFixed(2);
        document.getElementById("grandTotal").textContent = "₹" + grandTotal.toFixed(2);
    }

    // Listen for our custom cartUpdated event.
    document.addEventListener("cartUpdated", function(event) {
        document.getElementById("statusMessage").textContent =
            event.detail.itemName + " added. Cart updated!";
    });

    // Search event: filter the menu as the user types.
    document.getElementById("searchInput").addEventListener("input", function(event) {
        const searchText = event.target.value.toLowerCase();

        const filteredItems = foodItems.filter(function(item) {
            return item.name.toLowerCase().includes(searchText);
        });

        displayFoodItems(filteredItems);
    });

    // Clear all items from the cart.
    document.getElementById("clearCartBtn").addEventListener("click", function() {
        cart = [];
        updateCart();
        document.getElementById("statusMessage").textContent = "Cart cleared.";
    });

    // Programmatic click(): this button triggers the Masala Dosa Add to cart button.
    document.getElementById("autoAddBtn").addEventListener("click", function() {
        const dosaCard = Array.from(document.querySelectorAll(".food-card")).find(function(card) {
            return card.querySelector("h3").textContent === "Masala Dosa";
        });

        if (dosaCard) {
            dosaCard.querySelector(".add-button").click();
        } else {
            // If search is hiding the item, add it directly.
            addToCart(3);
        }
    });

    // Place order: use prompt(), confirm() and alert().
    document.getElementById("placeOrderBtn").addEventListener("click", function() {
        if (cart.length === 0) {
            alert("Your cart is empty. Please add food items first.");
            return;
        }

        // Prompt box collects the customer's name.
        const customerName = prompt("Please enter your name:");

        if (customerName === null || customerName.trim() === "") {
            alert("Please enter your name to continue.");
            return;
        }

        // Confirm box asks the customer to confirm the order.
        const orderConfirmed = confirm(
            "Hello " + customerName.trim() + ", do you want to place this order for " +
            document.getElementById("grandTotal").textContent + "?"
        );

        if (orderConfirmed) {
            // Custom event: notify the page that an order was placed.
            document.dispatchEvent(new CustomEvent("orderPlaced", {
                detail: { customer: customerName.trim() }
            }));

            alert("Thank you, " + customerName.trim() + "! Your order was placed successfully.");
            document.getElementById("statusMessage").textContent =
                "Order placed successfully for " + customerName.trim() + ".";
            cart = [];
            updateCart();
        } else {
            alert("Order cancelled.");
        }
    });

    // Listen for the custom orderPlaced event.
    document.addEventListener("orderPlaced", function(event) {
        console.log("Order placed for " + event.detail.customer);
    });

    // Example of an anonymous function used as an event callback.
    document.getElementById("foodMenu").addEventListener("click", function(event) {
        if (event.target.classList.contains("add-button")) {
            console.log("An Add to cart button was clicked.");
        }
    });
