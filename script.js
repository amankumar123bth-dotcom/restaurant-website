
// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Shopping Cart
let cart = [];

function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    if (cart.length === 0) {
        cartItems.textContent = "No items added yet.";
        cartTotal.textContent = "Total: ₹0";
        return;
    }

    cartItems.innerHTML = cart.map(item =>
        `<p>${item.name} - ₹${item.price}</p>`
    ).join("");

    const total = cart.reduce((sum, item) =>
        sum + item.price, 0
    );

    cartTotal.textContent = "Total: ₹" + total;
}

// WhatsApp Order
function checkout() {
    if (cart.length === 0) {
        alert("Please add some food items first!");
        return;
    }

    const phone = "919876543210"; // Replace with your WhatsApp number

    const total = cart.reduce((sum, item) =>
        sum + item.price, 0
    );

    let message = "Hello! I want to place an order:\n\n";

    cart.forEach(item => {
        message += `${item.name} - ₹${item.price}\n`;
    });

    message += `\nTotal: ₹${total}`;

    const url = "https://wa.me/" + phone +
        "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}

// Booking Form
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const guests = document.getElementById("guests").value;
    const message = document.getElementById("message").value;

    const whatsappNumber = "919876543210"; // Replace with restaurant number

    const bookingMessage =
        `Hello! I want to book a table.\n\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Email: ${email}\n` +
        `Date: ${date}\n` +
        `Time: ${time}\n` +
        `Guests: ${guests}\n` +
        `Request: ${message}`;

    const url = "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(bookingMessage);

    window.open(url, "_blank");

    alert("Your booking details are ready. Please send the WhatsApp message to confirm your reservation.");

    bookingForm.reset();
});

// Set minimum booking date to today
document.getElementById("date").min =
    new Date().toISOString().split("T")[0];
