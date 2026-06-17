let cart = 0;

const buttons = document.querySelectorAll("button");
const cartCount = document.getElementById("cartCount");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        cart++;
        cartCount.textContent = cart;
        alert("Product Added to Cart!");
    });
});

const searchBox = document.getElementById("searchBox");

if (searchBox) {
    searchBox.addEventListener("keyup", () => {

        const searchValue = searchBox.value.toLowerCase();

        const products = document.querySelectorAll(".product");

        products.forEach(product => {

            const title = product.querySelector("h3").textContent.toLowerCase();

            if (title.includes(searchValue)) {
                product.style.display = "block";
            }
            else {
                product.style.display = "none";
            }

        });

    });
}

// ── Hero Image Auto-Cycle (Slide Left ← Right) ──
(function () {
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length <= 1) return;

    let current = 0;
    let isAnimating = false;

    setInterval(() => {
        if (isAnimating) return;
        isAnimating = true;

        const outgoing = slides[current];
        current = (current + 1) % slides.length;
        const incoming = slides[current];

        // Outgoing slide exits to the left
        outgoing.classList.add('slide-left');
        outgoing.classList.remove('active');

        // Incoming slide enters from the right
        incoming.classList.add('active');

        // After transition ends, reset the outgoing slide back to default (off-screen right)
        setTimeout(() => {
            outgoing.classList.remove('slide-left');
            isAnimating = false;
        }, 750);
    }, 3000);
})();