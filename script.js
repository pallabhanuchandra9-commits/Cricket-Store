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

searchBox.addEventListener("keyup", () => {

    const searchValue = searchBox.value.toLowerCase();

    const products = document.querySelectorAll(".product");

    products.forEach(product => {

        const title = product.querySelector("h3").textContent.toLowerCase();

        if(title.includes(searchValue)){
            product.style.display = "block";
        }
        else{
            product.style.display = "none";
        }

    });

});