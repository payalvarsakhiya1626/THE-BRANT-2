document.addEventListener("DOMContentLoaded", function () {

    // Search
    const pageMap = {
    // MEN
    men: "man.html",
    man: "man.html",
    shirt: "man.html",
    "t-shirt": "man.html",
    tshirt: "man.html",
    hoodie: "man.html",
    jacket: "man.html",
    jeans: "man.html",
    blazer: "man.html",
    shoes: "man.html",

    // WOMEN
    women: "woman.html",
    woman: "woman.html",
    dress: "woman.html",
    kurti: "woman.html",
    top: "woman.html",
    heels: "woman.html",
    jewellery: "woman.html",
    perfume: "woman.html",
    watch: "woman.html",
    goggles: "woman.html",

    // KIDS
    kid: "kid's.html",
    kids: "kid's.html",
    toy: "kid's.html",
    toys: "kid's.html",
    cap: "kid's.html",
    bag: "kid's.html"
};

const searchInput = document.getElementById("search");

if (searchInput) {

    searchInput.addEventListener("keydown", function (e) {

        if (e.key !== "Enter") return;

        let value = this.value.toLowerCase().trim();

        for (let key in pageMap) {

            if (value.includes(key)) {

                window.location.href = pageMap[key];
                return;

            }

        }

        alert("No Product Found!");
    });

}
              
                

    // Cart Data
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Cart Count
    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.innerText = cart.length;
    }

    // Add To Cart
    const buttons = document.querySelectorAll(".add-cart");

    buttons.forEach((button) => {

        button.addEventListener("click", () => {

            const card = button.closest(".card");

            if (!card) return;

            const name = card.querySelector("h3").innerText;
            const price = card.querySelector(".price").innerText;
            const image = card.querySelector("img").src;

            cart.push({
                name,
                price,
                image
            });

            localStorage.setItem("cart", JSON.stringify(cart));

            if (cartCount) {
                cartCount.innerText = cart.length;
            }
            const toast = document.getElementById("toast");

toast.classList.add("show");

setTimeout(() => {
    toast.classList.remove("show");
}, 2000);
        });

    });
    const container = document.getElementById("cart-items");

if (container) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    displayCart();

    function displayCart() {

        container.innerHTML = "";

        if (cart.length === 0) {
            container.innerHTML =
                "<h2 class='empty-cart'>Cart is Empty 🛒</h2>";
            return;
        }

        cart.forEach((item, index) => {

            container.innerHTML += `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div
                    <h3>${item.name}</h3>

                    <p>${item.price}</p>

                    <p><b>Option:</b> ${item.option}</p>

                    <p><b>Qty:</b> ${item.quantity}</p>
                        <button class="remove-btn"
                            onclick="removeItem(${index})">
                            Remove 
                        </button>
                        <button class="buy-btn"
                            onclick="buyNow(${index})">
                         Buy Now
                        </button>
                    </div>
                </div>
            `;
        });
    }

    window.removeItem = function(index) {

        cart.splice(index, 1);

        localStorage.setItem("cart", JSON.stringify(cart));

        displayCart();
    };
    window.buyNow = function(index){

    localStorage.setItem(
        "buyNowProduct",
        JSON.stringify(cart[index])
    );

    window.location.href = "checkout.html";

};

}});

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if(menuToggle && navMenu){

    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });

}
// ==========================
// CHECKOUT FORM
// ==========================

const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {

    const paymentBtn = document.getElementById("payment-btn");
    const paymentError = document.getElementById("payment-error");

    function showError(input, msg) {

        document.querySelectorAll(".field-error").forEach(error => {
            error.innerText = "";
            error.style.display = "none";
        });

        document.querySelectorAll(".input-error").forEach(input => {
            input.classList.remove("input-error");
        });

        input.classList.add("input-error");

        const error = input.parentElement.querySelector(".field-error");

        if (error) {
            error.innerText = "❌ " + msg;
            error.style.display = "block";
        }

        input.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        input.focus();
    }


    checkoutForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const fullname = document.getElementById("fullname");
        const mobile = document.getElementById("mobile");
        const email = document.getElementById("email");
        const address = document.getElementById("address");
        const city = document.getElementById("city");
        const pincode = document.getElementById("pincode");

        // FULL NAME
        if (fullname.value.trim() === "") {
            showError(fullname, "Please enter full name.");
            return;
        }

        if (!/^[A-Za-z ]{3,}$/.test(fullname.value.trim())) {
            showError(fullname, "Only letters allowed.");
            return;
        }

        // MOBILE
        if (!/^[0-9]{10}$/.test(mobile.value.trim())) {
            showError(mobile, "Enter valid 10 digit mobile number.");
            return;
        }

        // EMAIL
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
            showError(email, "Enter valid email.");
            return;
        }

        // ADDRESS
        if (address.value.trim().length < 10) {
            showError(address, "Enter complete address.");
            return;
        }

        // CITY
        if (!/^[A-Za-z ]+$/.test(city.value.trim())) {
            showError(city, "Enter valid city.");
            return;
        }

        // PINCODE
        if (!/^[0-9]{6}$/.test(pincode.value.trim())) {
            showError(pincode, "Enter valid 6 digit pincode.");
            return;
        }

        // PAYMENT
        if (paymentBtn.innerText.includes("Select")) {

            if (paymentError) {

                paymentError.innerText =
                    "❌ Please select payment method.";

                paymentError.style.display = "block";

                paymentError.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }

            return;
        }

        // ==========================
        // SAVE ORDER
        // ==========================

        let orders =
            JSON.parse(localStorage.getItem("orders")) || [];

        let product =
            JSON.parse(localStorage.getItem("buyNowProduct"));

        if (product) {

            orders.push(product);

            localStorage.setItem(
                "orders",
                JSON.stringify(orders)
            );
        }

        // ==========================
        // SUCCESS PAGE
        // ==========================
        

const method = document.getElementById("payment-btn")?.innerText.toLowerCase() || "";

if (method.includes("credit") || method.includes("debit")) {
    const number = document.getElementById("card-number")?.value.replace(/\s/g, "") || "";
    const expiry = document.getElementById("expiry-date")?.value || "";
    const cvv = document.getElementById("cvv")?.value || "";

    if (!/^\d{16}$/.test(number)) {
        alert("❌ Card number must be 16 digits.");
        return;
    }

    const match = expiry.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
    const now = new Date();

    if (!match || (2000 + Number(match[2])) < now.getFullYear() ||
        ((2000 + Number(match[2])) === now.getFullYear() &&
        Number(match[1]) < now.getMonth() + 1)) {
        alert("❌ Enter a valid future expiry date (MM/YY).");
        return;
    }

    if (!/^\d{3,4}$/.test(cvv)) {
        alert("❌ CVV must contain 3 or 4 digits.");
        return;
    }
}

if (method.includes("upi")) {
    const upi = document.getElementById("upi-id")?.value.trim() || "";

    if (!/^[A-Za-z0-9._-]+@[A-Za-z0-9.-]+$/.test(upi)) {
        alert("❌ Enter a valid UPI ID, e.g. name@bank.");
        return;
    }
}

        window.location.href = "success.html";

    });


    // Remove field error while typing

    document.querySelectorAll(
        "#checkout-form input, #checkout-form textarea"
    ).forEach(input => {

        input.addEventListener("input", function () {

            this.classList.remove("input-error");

            const error =
                this.parentElement.querySelector(".field-error");

            if (error) {
                error.innerText = "";
                error.style.display = "none";
            }

        });

    });

}
const buyButtons = document.querySelectorAll(".buy-now");

buyButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const card = button.closest(".card");

        const product = {
            name: card.querySelector("h3").innerText,
            price: card.querySelector(".price").innerText,
            image: card.querySelector("img").src
        };

        localStorage.setItem(
            "buyNowProduct",
            JSON.stringify(product)
        );

        window.location.href = "checkout.html";
    });

});

// Hero Slider

const slides = document.querySelectorAll(".slide");

if(slides.length > 0){

    let currentSlide = 0;

    setInterval(() => {

        slides[currentSlide].classList.remove("active");

        currentSlide++;

        if(currentSlide >= slides.length){
            currentSlide = 0;
        }

        slides[currentSlide].classList.add("active");

    }, 4000);

}

// Contact Form

const contactForm = document.getElementById("contact-form");

if(contactForm){

    contactForm.addEventListener("submit", function(e){

        e.preventDefault();

        alert("✅ Message Sent Successfully!");

        contactForm.reset();

    });

}

//=======search=========
const searchInput = document.getElementById("search");
const suggestionsBox = document.getElementById("suggestions");

if (searchInput && suggestionsBox) {

const allProducts = [

    // MEN
    { name: "Black T-Shirt", page: "man.html" },
    { name: "White T-Shirt", page: "man.html" },
    { name: "Blue Jeans", page: "man.html" },
    { name: "Hoodie", page: "man.html" },
    { name: "Jacket", page: "man.html" },
    { name: "Blazer", page: "man.html" },
    { name: "Formal Shirt", page: "man.html" },
    { name: "Sneakers", page: "man.html" },
    { name: "Sports Shoes", page: "man.html" },

    // WOMEN
    
    { name: "Kurti", page: "woman.html" },
    { name: "Top", page: "woman.html" },
    { name: "Heels", page: "woman.html" },
    { name: "Hand Bag", page: "woman.html" },
    { name: "Perfume", page: "woman.html" },
    { name: "Watch", page: "woman.html" },
    { name: "Jewellery", page: "woman.html" },
    { name: "Goggles", page: "woman.html" },

    // KIDS
    { name: "Toy Car", page: "kid's.html" },
    { name: "Teddy Bear", page: "kid's.html" },
    { name: "School Bag", page: "kid's.html" },
    { name: "Kids Cap", page: "kid's.html" },
    { name: "Football", page: "kid's.html" },
   

];

    searchInput.addEventListener("input", function () {

        const value = this.value.toLowerCase().trim();
        
 
        suggestionsBox.innerHTML = "";

       allProducts.forEach(product => {

    if (product.name.toLowerCase().includes(value)) {

        const item = document.createElement("div");

        item.className = "suggestion-item";

        item.innerHTML = "🔍 " + product.name;

        item.onclick = function () {

    localStorage.setItem("searchProduct", product.name);

    window.location.href = product.page;

};

        suggestionsBox.appendChild(item);

    }

});
               
        if (value === "") {

            cards.forEach(card => {

                card.style.display = "";

            });

        }

    });

}


const ordersContainer =
    document.getElementById("orders-container");

if(ordersContainer){

    let orders =
        JSON.parse(localStorage.getItem("orders")) || [];

    if(orders.length === 0){

        ordersContainer.innerHTML =
        "<h2 class='empty-cart'>No Orders Yet 📦</h2>";

    }else{

        orders.forEach(order => {

            ordersContainer.innerHTML += `
                <div class="cart-item">
                    <img src="${order.image}">
                    <div>
                        <h3>${order.name}</h3>
                        <p>${order.price}</p>
                    </div>
                </div>
            `;

        });

    }

}

// ==========================
// PREMIUM CHECKOUT
// ==========================

const checkoutImage = document.getElementById("checkout-image");
const checkoutName = document.getElementById("checkout-name");
const checkoutPrice = document.getElementById("checkout-price");

if(checkoutImage && checkoutName && checkoutPrice){

    const product =
        JSON.parse(localStorage.getItem("buyNowProduct"));

    if(product){

        checkoutImage.src = product.image;
        checkoutName.innerText = product.name;
        checkoutPrice.innerText = product.price;
        document.getElementById("checkout-option").innerText =
        product.option || "-";

        document.getElementById("checkout-qty").innerText =
        product.quantity || 1;

    }

}
const summaryPrice = document.getElementById("summary-price");
const summaryTotal = document.getElementById("summary-total");

if(summaryPrice && summaryTotal){

    const product =
    JSON.parse(localStorage.getItem("buyNowProduct"));

    if(product){

        // Price se ₹ hatao aur number banao
        const price = parseInt(
            product.price.replace(/[^\d]/g,"")
        );

        // Quantity lo (agar na ho to 1)
        const qty = product.quantity || 1;

        // Total calculate karo
        const total = price * qty;

        // Show values
        summaryPrice.innerText = "₹" + price + " × " + qty;

        summaryTotal.innerText = "₹" + total;

    }

}

// ==========================
// Premium Payment Selector
// ==========================

const paymentBtn = document.getElementById("payment-btn");
const paymentOptions = document.getElementById("payment-options");
const paymentItems = document.querySelectorAll(".payment-item");

if (paymentBtn && paymentOptions) {

    paymentBtn.addEventListener("click", function (e) {

        e.preventDefault();

        paymentOptions.classList.toggle("show");

    });

    paymentItems.forEach(function (item) {

        item.addEventListener("click", function () {

            paymentBtn.innerHTML = item.dataset.value + " ▼";

            const upiBox = document.getElementById("upi-box");
            const cardBox = document.getElementById("card-box");

            if (upiBox) {
                upiBox.style.display = "none";
            }

            if (cardBox) {
                cardBox.style.display = "none";
            }

            if (item.dataset.value === "UPI Payment") {

                if (upiBox) {
                    upiBox.style.display = "block";
                }

            }

            if (item.dataset.value === "Credit / Debit Card") {

                if (cardBox) {
                    cardBox.style.display = "block";
                }

            }

            // Payment error hide
            const paymentError =
                document.getElementById("payment-error");

            if (paymentError) {

                paymentError.style.display = "none";
                paymentError.innerText = "";

            }

            paymentOptions.classList.remove("show");

        });

    });

    document.addEventListener("click", function (e) {

        if (
            !paymentBtn.contains(e.target) &&
            !paymentOptions.contains(e.target)
        ) {

            paymentOptions.classList.remove("show");

        }

    });

}
// =========================
// POPUP VARIABLES
// =========================

const popup = document.getElementById("productPopup");
const popupImage = document.getElementById("popup-image");
const popupName = document.getElementById("popup-name");
const popupPrice = document.getElementById("popup-price");

const popupCart = document.getElementById("popupCart");
const popupBuy = document.getElementById("popupBuy");

const closePopup = document.getElementById("closePopup");

const optionTitle = document.getElementById("option-title");
const optionBox = document.getElementById("option-box");

const colorTitle = document.getElementById("color-title");
const colorBox = document.getElementById("color-box");

let selectedColor = "";
let currentProduct = {};
let selectedOption = "";
let qty = 1;

let currentReviewProduct = "";

function showProductReviews(productName) {

    const reviewsList = document.getElementById("reviews-list");
    const reviewSummary = document.getElementById("review-summary");
    const productStars = document.getElementById("product-stars");

    if (!reviewsList || !reviewSummary || !productStars) return;

    const reviews = getProductReviews(productName);

    if (reviews.length === 0) {
        reviewSummary.innerText = "0 Reviews";
        productStars.innerText = "☆☆☆☆☆";

        reviewsList.innerHTML = `
            <p class="no-reviews">No reviews yet.</p>
        `;

        return;
    }

    let totalRating = 0;

    reviews.forEach(function(review) {
        totalRating += Number(review.rating);
    });

    const averageRating = totalRating / reviews.length;

    const roundedRating = Math.round(averageRating);

    productStars.innerText =
        "⭐".repeat(roundedRating) +
        "☆".repeat(5 - roundedRating);

    reviewSummary.innerText =
        averageRating.toFixed(1) +
        " | " +
        reviews.length +
        " Reviews";

    reviewsList.innerHTML = "";

    reviews.forEach(function(review) {

        const reviewBox = document.createElement("div");

        reviewBox.className = "single-review";

        reviewBox.innerHTML = `
            <div class="review-top">
                <strong>${review.name}</strong>
                <span>${"⭐".repeat(Number(review.rating))}</span>
            </div>

            <p>${review.text}</p>

            <small>${review.date}</small>
        `;

        reviewsList.appendChild(reviewBox);
    });
}
document.addEventListener("click", function (e) {

    if (e.target.closest("#write-review-btn")) {

        const productName =
            document.getElementById("popup-name").innerText.trim();

        if (!productName) {
            alert("Product not found!");
            return;
        }

        const name = prompt("Enter your name:");

        if (!name || name.trim() === "") {
            return;
        }

        const rating = prompt("Give rating from 1 to 5:");

        if (!rating || Number(rating) < 1 || Number(rating) > 5) {
            alert("Please enter a rating between 1 and 5.");
            return;
        }

        const text = prompt("Write your review:");

        if (!text || text.trim() === "") {
            return;
        }

        const allReviews = JSON.parse(
            localStorage.getItem("productReviews") || "{}"
        );

        if (!allReviews[productName]) {
            allReviews[productName] = [];
        }

        allReviews[productName].push({
            name: name.trim(),
            rating: Number(rating),
            text: text.trim(),
            date: new Date().toLocaleDateString()
        });

        localStorage.setItem(
            "productReviews",
            JSON.stringify(allReviews)
        );

        showProductReviews(productName);

        alert("✅ Review added successfully!");
    }

});
       
// =========================
// OPEN POPUP
// =========================

document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("click",function(e){

if(
e.target.closest(".add-cart")||
e.target.closest(".buy-now")
)return;

qty=1;
selectedOption="";

document.getElementById("qty").innerText=1;

currentProduct={

image:this.querySelector("img").src,
name:this.querySelector("h3").innerText,
price:this.querySelector(".price").innerText

};

popupImage.src=currentProduct.image;
popupName.innerText=currentProduct.name;
popupPrice.innerText=currentProduct.price;

showProductReviews(currentProduct.name);

const category=this.dataset.category;

let title="";
let data=[];
let colors = [];


switch(category){

case "clothes":

title="Select Size";

data=["S","M","L","XL"];

colors = ["Black","White","Blue","Red"];

break;

case "shoes":

title="Select Shoe Size";

data=["6","7","8","9","10"];

colors = ["Black","White"];

break;

case "heels":

title="Select Heel Size";

data=["5","6","7","8","9"];

colors = ["Black","Red","White"];

break;

case "perfume":

title="Select Volume";

data=["50ml","100ml","200ml"];

colors = [];

break;

case "jewellery":

title="Select Material";

data=["Gold","Silver","Rose Gold"];

colors = [];


break;

case "watch":

title="Select Strap";

data=["Leather","Steel","Silicone"];

colors = ["Black","Brown","Silver"];


break;

case "goggles":

title="Select Lens";

data=["Black","Blue","Brown"];

break;

case "cap":

    title = "Select Size";

    data = ["S", "M", "L"];

    break;

case "toys":

    title = "Select Age";

    data = ["2-4 Years", "5-7 Years", "8-10 Years"];

    break;

case "bag":

title="Select Color";

data=["Black","Brown","White"];

colors = [];

break;

default:

title="Options";

data=[];

}

optionTitle.innerText=title;

optionBox.innerHTML="";

// =========================
// DYNAMIC COLORS
// =========================

selectedColor = "";

colorBox.innerHTML = "";

if (colors.length > 0) {

    colorTitle.style.display = "block";
    colorBox.style.display = "flex";

    colors.forEach(color => {

        const span = document.createElement("span");

        span.classList.add("color-circle");

        span.style.background = color.toLowerCase();

        // Silver aur Rose Gold ke liye
        if(color === "Silver"){
            span.style.background = "silver";
        }

        if(color === "Rose Gold"){
            span.style.background = "#b76e79";
        }

        if(color === "Brown"){
            span.style.background = "brown";
        }

        span.onclick = function(){

            selectedColor = color;

            document.querySelectorAll("#color-box span").forEach(c=>{

                c.classList.remove("active-color");

            });

            span.classList.add("active-color");

        };

        colorBox.appendChild(span);

    });

}else{

    colorTitle.style.display = "none";
    colorBox.style.display = "none";

}

data.forEach(item=>{

const btn=document.createElement("button");

btn.innerText=item;

btn.onclick=function(){

selectedOption=item;

document.querySelectorAll("#option-box button").forEach(b=>{

b.classList.remove("active-option");

});

btn.classList.add("active-option");

};

optionBox.appendChild(btn);

});

popup.classList.add("active");

});

});

// =========================
// CLOSE POPUP
// =========================

function closeProductPopup(){

    popup.classList.remove("active");

    qty = 1;

    selectedOption = "";

    document.getElementById("qty").innerText = 1;

}

closePopup.onclick = closeProductPopup;

popup.onclick = function(e){

    if(e.target===popup){

        closeProductPopup();

    }

}

document.addEventListener("keydown",function(e){

    if(e.key==="Escape"){

        closeProductPopup();

    }

});
// =========================
// QUANTITY
// =========================
const plusBtn = document.getElementById("plusQty");
const minusBtn = document.getElementById("minusQty");
const qtyText = document.getElementById("qty");

if (plusBtn && minusBtn && qtyText) {

    plusBtn.onclick = function () {

        qty++;
        qtyText.innerText = qty;

    };

    minusBtn.onclick = function () {

        if (qty > 1) {

            qty--;
            qtyText.innerText = qty;

        }

    };

}
// =========================
// POPUP ADD TO CART
// =========================
if (popupCart) {
    

    popupCart.onclick = function () {

        console.log("Popup Add To Cart Clicked");

        if (selectedOption == "") {

            alert("Please Select " + optionTitle.innerText);
            return;

        }
if (colorBox.children.length > 0 && !selectedColor) {
    alert("Please Select Color");
    return;
}
       
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push({

            image: currentProduct.image,
            name: currentProduct.name,
            price: currentProduct.price,
            option: selectedOption,
            color: selectedColor,
            quantity: qty

        });

        localStorage.setItem("cart", JSON.stringify(cart));

        const cartCount = document.getElementById("cart-count");

        if (cartCount) {

            cartCount.innerText = cart.length;

        }

        popup.classList.remove("active");

        const toast = document.getElementById("toast");

        if (toast) {

            toast.classList.add("show");

            setTimeout(() => {

                toast.classList.remove("show");

            }, 2000);

        }

    };

}
// =========================
// POPUP BUY NOW
// =========================
if (popupBuy) {

    popupBuy.onclick = function () {

        if (selectedOption == "") {

            alert("Please Select " + optionTitle.innerText);
            return;

        }

        localStorage.setItem(

            "buyNowProduct",

            JSON.stringify({

                image: currentProduct.image,
                name: currentProduct.name,
                price: currentProduct.price,
                option: selectedOption,
                color: selectedColor,
                quantity: qty

            })

        );

        window.location.href = "checkout.html";

    };

}
window.addEventListener("load", () => {

    setTimeout(() => {

        const productName = localStorage.getItem("searchProduct");

        if (!productName) return;

        const cards = document.querySelectorAll(".card");

        cards.forEach(card => {

            const title = card.querySelector("h3").innerText.trim().toLowerCase();

            if (title.includes(productName.trim().toLowerCase())) {

                card.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                card.style.boxShadow = "0 0 30px gold";

                setTimeout(() => {
                    card.style.boxShadow = "";
                }, 2500);

            }

        });

        localStorage.removeItem("searchProduct");

    }, 500);

});

// =========================
// INPUT VALIDATION
// =========================

const fullname = document.getElementById("fullname");
const mobile = document.getElementById("mobile");
const city = document.getElementById("city");
const pincode = document.getElementById("pincode");

// Name - Sirf letters aur space
if(fullname){
    fullname.addEventListener("input", function(){
        this.value = this.value.replace(/[^A-Za-z ]/g, "");
    });
}

// City - Sirf letters aur space
if(city){
    city.addEventListener("input", function(){
        this.value = this.value.replace(/[^A-Za-z ]/g, "");
    });
}

// Mobile - Sirf numbers (10 digits)
if(mobile){
    mobile.addEventListener("input", function(){
        this.value = this.value.replace(/\D/g, "").slice(0,10);
    });
}

// Pincode - Sirf numbers (6 digits)
if(pincode){
    pincode.addEventListener("input", function(){
        this.value = this.value.replace(/\D/g, "").slice(0,6);
    });
}

      