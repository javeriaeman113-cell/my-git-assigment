// --- 1. WATCHES SLIDER DATA & LOGIC ---
const watches = [
    {
        number: "01",
        brand: "MICHAEL KORS",
        title: "BLAKE",
        subtitle: "BLACK TONE",
        desc: "Introducing the Blake, a sophisticated watch that works for both casual and formal occasions. Stainless steel renders it a lasting timepiece, while the minimalist display is detailed with understated subdials.",
        price: 250,
        img: "https://i.pinimg.com/736x/6f/28/34/6f2834241a8410af9cded00a134fd455.jpg"
    },
    {
        number: "02",
        brand: "EMPORIO ARMANI",
        title: "RENATO",
        subtitle: "SILVER CHRONO",
        desc: "A bold statement piece featuring a sleek silver stainless steel bracelet and precision chronograph movement. Designed for modern elegance and everyday durability.",
        price: 320,
        img: "https://i.pinimg.com/736x/c6/f9/2f/c6f92fa98c81e7b5c50859e08fa4d5a2.jpg"
    },
    {
        number: "03",
        brand: "FOSSIL",
        title: "GRANT",
        subtitle: "CLASSIC LEATHER",
        desc: "Timeless Roman numerals meet a rich dark leather strap. The Grant watch brings vintage inspiration to your wrist with reliable quartz accuracy.",
        price: 180,
        img: "https://i.pinimg.com/736x/e2/5d/61/e25d61ab390dbfe4fb5e8da9df8c552e.jpg"
    }
];

let currentIndex = 0;
const heroWrapper = document.getElementById("hero-wrapper");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const slideNumber = document.getElementById("slide-number");
const brandName = document.getElementById("brand-name");
const mainTitle = document.getElementById("main-title");
const subTitle = document.getElementById("sub-title");
const watchDesc = document.getElementById("watch-desc");
const addCartBtn = document.getElementById("add-cart-btn");

function updateWatch(index) {
    const watch = watches[index];
    if (!slideNumber) return;
    slideNumber.textContent = watch.number;
    brandName.textContent = watch.brand;
    mainTitle.textContent = watch.title;
    subTitle.textContent = watch.subtitle;
    watchDesc.textContent = watch.desc;
    addCartBtn.textContent = `ADD TO CART - $${watch.price}`;
    heroWrapper.style.backgroundImage = `linear-gradient(to right, rgba(0, 0, 0, 0.9) 35%, rgba(0, 0, 0, 0.3) 100%), url('${watch.img}')`;
}

if (nextBtn && prevBtn) {
    nextBtn.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % watches.length;
        updateWatch(currentIndex);
    });
    prevBtn.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + watches.length) % watches.length;
        updateWatch(currentIndex);
    });
}


// --- 2. SLIDE-OUT CART DRAWER & SHOP ADD TO CART ---


if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Aapka cart khali hai!");
            return;
        }
        alert("Thank you for your order! Our luxury concierge will confirm shortly.");
        cart = [];
        renderCart();
        closeCartDrawer();
    });
}


// --- 3. SHOP SEARCH & FILTER ---

// --- 4. CONTACT FORM REAL-TIME VALIDATION ---
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    const nameInput = document.getElementById("contact-name");
    const phoneInput = document.getElementById("contact-phone");
    const addressInput = document.getElementById("contact-address");
    const commentInput = document.getElementById("contact-comment");

    const nameError = document.getElementById("name-error");
    const phoneError = document.getElementById("phone-error");
    const addressError = document.getElementById("address-error");
    const commentError = document.getElementById("comment-error");
    const formSuccess = document.getElementById("form-success");

    function validateField(input, errorEl, type) {
        if (!input || !errorEl) return true;
        const val = input.value.trim();
        let errorMsg = "";

        if (type === "name") {
            if (val !== "" && !/^[a-zA-Z\s]{3,}$/.test(val)) {
                errorMsg = "Name must be at least 3 letters (no numbers).";
            }
        } 
        else if (type === "phone") {
            if (val !== "" && !/^[0-9+\-\s]{10,15}$/.test(val)) {
                errorMsg = "Enter a valid phone number (10-15 digits).";
            }
        } 
        else if (type === "address") {
            if (val !== "" && val.length < 8) {
                errorMsg = "Address must be at least 8 characters.";
            }
        } 
        else if (type === "comment") {
            if (val !== "" && val.length < 5) {
                errorMsg = "Comment must be at least 5 characters.";
            }
        }

        errorEl.textContent = errorMsg;
        if (errorMsg) {
            input.classList.add("input-error");
            input.classList.remove("input-valid");
            return false;
        } else {
            if (val !== "") {
                input.classList.remove("input-error");
                input.classList.add("input-valid");
            } else {
                input.classList.remove("input-error", "input-valid");
            }
            return true;
        }
    }

    if (nameInput) nameInput.addEventListener("input", () => validateField(nameInput, nameError, "name"));
    if (phoneInput) phoneInput.addEventListener("input", () => validateField(phoneInput, phoneError, "phone"));
    if (addressInput) addressInput.addEventListener("input", () => validateField(addressInput, addressError, "address"));
    if (commentInput) commentInput.addEventListener("input", () => validateField(commentInput, commentError, "comment"));

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (formSuccess) formSuccess.textContent = "";

        const nameVal = nameInput ? nameInput.value.trim() : "";
        const phoneVal = phoneInput ? phoneInput.value.trim() : "";
        const addressVal = addressInput ? addressInput.value.trim() : "";
        const commentVal = commentInput ? commentInput.value.trim() : "";

        let isNameValid = nameVal !== "" && /^[a-zA-Z\s]{3,}$/.test(nameVal);
        let isPhoneValid = phoneVal !== "" && /^[0-9+\-\s]{10,15}$/.test(phoneVal);
        let isAddressValid = addressVal !== "" && addressVal.length >= 8;
        let isCommentValid = commentVal !== "" && commentVal.length >= 5;

        if (!isNameValid && nameError) nameError.textContent = "Please enter a valid name (min 3 letters).";
        if (!isPhoneValid && phoneError) phoneError.textContent = "Please enter a valid phone number (10-15 digits).";
        if (!isAddressValid && addressError) addressError.textContent = "Please enter a valid address (min 8 chars).";
        if (!isCommentValid && commentError) commentError.textContent = "Please write a comment (min 5 chars).";

        if (isNameValid && isPhoneValid && isAddressValid && isCommentValid) {
            if (formSuccess) formSuccess.textContent = "✓ Message sent successfully! Our concierge will contact you soon.";
            contactForm.reset();
            [nameInput, phoneInput, addressInput, commentInput].forEach(el => {
                if (el) el.classList.remove("input-valid");
            });
            setTimeout(() => { 
                if (formSuccess) formSuccess.textContent = ""; 
            }, 4000);
        }
    });
}
// Search Overlay Open & Close Logic
const searchIcon = document.getElementById("search-icon");
const searchOverlay = document.getElementById("search-overlay");
const closeSearch = document.getElementById("close-search");
const liveSearchInput = document.getElementById("live-search-input");

if (searchIcon && searchOverlay) {
    searchIcon.addEventListener("click", () => {
        searchOverlay.classList.add("active");
        if (liveSearchInput) {
            setTimeout(() => liveSearchInput.focus(), 100);
        }
    });
}

if (closeSearch && searchOverlay) {
    closeSearch.addEventListener("click", () => {
        searchOverlay.classList.remove("active");
        if (liveSearchInput) liveSearchInput.value = "";
    });
}

// ESC key press karne se bhi search band ho jaye
window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && searchOverlay) {
        searchOverlay.classList.remove("active");
    }
});

// Live Search filtering inside Shop Section
if (liveSearchInput) {
    liveSearchInput.addEventListener("input", (e) => {
        const term = e.target.value.toLowerCase();
        const watchCards = document.querySelectorAll(".watch-card");

        watchCards.forEach(card => {
            const text = card.innerText.toLowerCase();
            card.style.display = text.includes(term) ? "block" : "none";
        });

        if (term.length > 0) {
            const shopSec = document.getElementById("shop");
            if (shopSec) shopSec.scrollIntoView({ behavior: "smooth" });
        }
    });

    // ==> Yeh wala Enter key ka code yahan add karein:
    liveSearchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            searchOverlay.classList.remove("active");
            const shopSec = document.getElementById("shop");
            if (shopSec) shopSec.scrollIntoView({ behavior: "smooth" });
        }
    });
}
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Page load hote hi cart count aur drawer update karein
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
});

// 1. Add to Cart function (Sabhi 24 boxes ke liye automatic)
function addToCartFromCard(buttonElement) {
    let card = buttonElement.closest('.watch-card');
    
    let productName = card.querySelector('h3').innerText;
    let priceText = card.querySelector('.price').innerText;
    let productPrice = parseFloat(priceText.replace('$', ''));
    
    let existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: productPrice,
            quantity: 1
        });
    }
    
    saveAndRefreshCart();
    toggleCart(); // Jaise hi item add ho, drawer khul jaye
}

// 2. Toggle Cart Drawer Open/Close
function toggleCart() {
    document.getElementById('cart-drawer').classList.toggle('open');
    document.getElementById('cart-overlay').classList.toggle('open');
}

// 3. Update Quantity (+ / -)
function changeQuantity(productName, amount) {
    let item = cart.find(i => i.name === productName);
    if (item) {
        item.quantity += amount;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.name !== productName);
        }
    }
    saveAndRefreshCart();
}

// 4. Remove Item from Cart
function removeFromCart(productName) {
    cart = cart.filter(i => i.name !== productName);
    saveAndRefreshCart();
}

// 5. Save to LocalStorage & Refresh UI
function saveAndRefreshCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

// 6. Render UI (HTML ko update karna)
function updateCartUI() {
    let container = document.getElementById('cart-items-container');
    let totalPriceElement = document.getElementById('cart-total-price');
    let cartCountElement = document.getElementById('cart-count');
    
    container.innerHTML = '';
    
    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-cart-msg" style="text-align:center; color:#777; margin-top:40px;">Your cart is empty</p>';
        totalPriceElement.innerText = '$0.00';
        cartCountElement.innerText = '0';
        return;
    }
    
    let total = 0;
    let totalCount = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        totalCount += item.quantity;
        
        let itemDiv = document.createElement('div');
        itemDiv.classList.add('cart-item');
        itemDiv.innerHTML = `
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
            </div>
            <div class="cart-item-actions">
                <button onclick="changeQuantity('${item.name}', -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity('${item.name}', 1)">+</button>
                <button class="remove-btn" onclick="removeFromCart('${item.name}')">&times;</button>
            </div>
        `;
        container.appendChild(itemDiv);
    });
    
    totalPriceElement.innerText = `$${total.toFixed(2)}`;
    cartCountElement.innerText = totalCount;
}

// 7. Checkout Function
function checkout() {
    if (cart.length === 0) {
        alert("Aapka cart khaali hai!");
        return;
    }
    alert("Thank you! Order process kiya ja raha hai.");
    cart = [];
    saveAndRefreshCart();
    toggleCart();
}