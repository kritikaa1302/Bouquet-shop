// Flower Shop Data (with INR prices and detailed descriptions)
const bouquetCollection = [
    { 
        id: 1, 
        name: "Dawn Petal Bouquet", 
        priceUSD: 48,
        priceINR: 400,
        image: "https://www.flowerlabusa.com/cdn/shop/products/WeddingFlowerArrangementMiamiBeach_800x.jpg?v=1645013667", 
        category: "romantic", 
        description: "Soft blush roses & peonies",
        fragrance: "A delicate blend of fresh rose petals with subtle hints of honey and vanilla. The fragrance is soft, romantic, and lingers gently throughout the day.",
        beauty: "Elegant blush pink roses arranged with fluffy peonies create a dreamy, cloud-like appearance. Each petal is carefully selected for its perfect bloom, symbolizing grace and admiration.",
        significance: "The Dawn Petal Bouquet represents new beginnings and the beauty of a fresh start. Roses convey love and passion, while peonies add prosperity and good fortune. Perfect for anniversaries or celebrating a milestone."
    },
    { 
        id: 2, 
        name: "Mystic Lavender", 
        priceUSD: 52,
        priceINR: 350,
        image: "https://cdn.ecommercedns.uk/files/0/233350/0/42772470/bab45101-3317-4540-ac45-7ca650dec8fe.jpg", 
        category: "calm", 
        description: "Lavender, eucalyptus & white lilies",
        fragrance: "Calming lavender mingles with the crisp, refreshing scent of eucalyptus. The white lilies add a subtle, sweet undertone that promotes relaxation and clarity.",
        beauty: "A soothing palette of purple lavenders, silver-green eucalyptus, and pristine white lilies creates a serene, spa-like aesthetic. The arrangement feels airy and elegant.",
        significance: "Lavender symbolizes calmness and devotion, eucalyptus represents healing, and white lilies embody purity. This bouquet is ideal for moments of self-care, get-well wishes, or meditation spaces."
    },
    { 
        id: 3, 
        name: "Golden Hour", 
        priceUSD: 64,
        priceINR: 500,
        image: "https://i.pinimg.com/736x/d8/24/74/d82474b40b7afa8881ab9067d8576144.jpg",
        category: "vibrant", 
        description: "Sunflowers, marigolds & wildflowers",
        fragrance: "A cheerful, honey‑like scent from sunflowers paired with the earthy, spicy aroma of marigolds. Wildflowers add a fresh, meadow-like fragrance.",
        beauty: "Bold yellow sunflowers take center stage, surrounded by bright orange marigolds and a whimsical mix of wildflowers. It radiates warmth and joy.",
        significance: "Sunflowers symbolize adoration and loyalty, marigolds represent passion and creativity. This bouquet celebrates friendship, achievements, and sunny dispositions."
    },
    { 
        id: 4, 
        name: "Enchanted Garden", 
        priceUSD: 58,
        priceINR: 800,
        image: "https://www.brides.com/thmb/zcxkQsb2EYYlR26h5pw5y3Yt-gg=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/bridalbouquet-f06d522274964347bfe902539b8fd477.jpg", 
        category: "romantic", 
        description: "Cottage-style mix, pastel charm",
        fragrance: "A gentle mix of sweet pea, lavender, and garden roses creates a nostalgic, old-fashioned floral scent reminiscent of a countryside garden.",
        beauty: "Soft pastels of pink, lilac, and cream are arranged in a loose, organic style. The look is romantic and effortlessly beautiful, like a fairy-tale garden.",
        significance: "This bouquet evokes a sense of wonder and nostalgia. It's perfect for expressing gratitude, celebrating a new home, or simply bringing a touch of enchantment to everyday life."
    },
    { 
        id: 5, 
        name: "Blush & Bloom", 
        priceUSD: 45,
        priceINR: 300,
        image: "https://perfectgiftadda.com/wp-content/uploads/2023/12/IMG_1186-scaled.jpeg", 
        category: "elegant", 
        description: "Pink roses, baby's breath & freesia",
        fragrance: "Light and airy with the classic scent of pink roses, complemented by the sweet, honey-like aroma of freesia. Baby's breath adds a subtle, clean note.",
        beauty: "Delicate pink roses are paired with clusters of baby's breath and sprigs of freesia, creating a soft, feminine arrangement that feels both elegant and modern.",
        significance: "Pink roses symbolize admiration and joy, freesia represents trust and friendship, and baby's breath signifies everlasting love. Ideal for birthdays, bridal showers, or just because."
    },
    { 
        id: 6, 
        name: "Midnight Velvet", 
        priceUSD: 72,
        priceINR: 600,
        image: "https://perfectgiftadda.com/wp-content/uploads/2023/07/IMG_6419-scaled.jpeg", 
        category: "luxury", 
        description: "Deep red roses, orchids & dark foliage",
        fragrance: "Intense and captivating—deep red roses release a rich, classic rose scent, while orchids add an exotic, subtle vanilla note. Dark foliage provides an earthy base.",
        beauty: "Rich crimson roses, exotic purple orchids, and glossy dark foliage create a dramatic, opulent arrangement. Perfect for making a bold statement.",
        significance: "Red roses symbolize deep love and respect, orchids represent strength and luxury. This bouquet is meant for grand gestures—anniversaries, apologies, or celebrations of success."
    }
];

// Array of flower images for rotating hero background
const heroBackgrounds = [
    "url('https://asset.bloomnation.com/c_pad,d_vendor:global:catalog:product:image.png,f_auto,fl_preserve_transparency,q_auto/v1739253766/vendor/10234/catalog/product/2/0/20250210220224_file_67aa777036d1d')",
    "url('https://perfectgiftadda.com/wp-content/uploads/2023/07/IMG_6419-scaled.jpeg')",
    "url('https://i.pinimg.com/control1/1200x/1b/db/c4/1bdbc4442360f388ea1c2aed360a7ab0.jpg')",
    "url('https://i.pinimg.com/control1/1200x/4b/90/65/4b90655b4f7aa2a372bcdb420176d7c8.jpg')",
    "url('https://i.pinimg.com/control1/1200x/76/e9/24/76e9241236801003ddc6af4fe979d5c4.jpg')",
];

let currentBgIndex = 0;
let bgInterval;

// Cart State
let cart = [];
let currentFilter = 'all';
let currentQuizRecommendation = null; // store recommended bouquet for later use

// ========== CART FUNCTIONS ==========
function loadCart() {
    const savedCart = localStorage.getItem('flowerCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

function saveCart() {
    localStorage.setItem('flowerCart', JSON.stringify(cart));
    updateCartUI();
}

function addToCart(product, event) {
    if (event) event.stopPropagation();
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();

    const button = document.querySelector(`.add-to-cart[data-id="${product.id}"]`);
    if (button) {
        const originalText = button.innerHTML;
        button.innerHTML = 'Added! ✓';
        button.classList.add('added');
        setTimeout(() => {
            button.innerHTML = originalText;
            button.classList.remove('added');
        }, 1000);
    }
    openCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
}

function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        const newQuantity = (item.quantity || 1) + change;
        if (newQuantity <= 0) {
            removeFromCart(id);
        } else {
            item.quantity = newQuantity;
            saveCart();
        }
    }
}

function updateCartUI() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotalSpan = document.getElementById('cartTotal');
    const cartCountSpans = document.querySelectorAll('#cartCount, #floatingCartCount');

    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.priceINR * (item.quantity || 1)), 0);

    cartCountSpans.forEach(span => span.textContent = totalItems);

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-flower"></i>
                <p>Your garden is empty. Add beautiful blooms!</p>
            </div>
        `;
        cartFooter.style.display = 'none';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p class="cart-item-price">₹${item.priceINR}</p>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity || 1}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <i class="fas fa-trash-alt remove-item" onclick="removeFromCart(${item.id})"></i>
                    </div>
                </div>
            </div>
        `).join('');
        cartFooter.style.display = 'block';
        cartTotalSpan.textContent = `₹${totalPrice.toFixed(2)}`;
    }

    // Attach checkout listener (opens checkout modal)
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        const newBtn = checkoutBtn.cloneNode(true);
        checkoutBtn.parentNode.replaceChild(newBtn, checkoutBtn);
        newBtn.addEventListener('click', openCheckout);
    }
}

// ========== PRODUCT RENDERING (SINGLE-CLICK MODAL) ==========
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    let filteredProducts = bouquetCollection;
    if (currentFilter !== 'all') {
        filteredProducts = bouquetCollection.filter(p => p.category === currentFilter);
    }

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<div class="empty-cart" style="grid-column: 1/-1;"><i class="fas fa-seedling"></i><p>No blooms match this mood 🌸 try another filter.</p></div>';
        return;
    }

    productsGrid.innerHTML = '';
    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.setAttribute('data-id', product.id);
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-price">₹${product.priceINR}</div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-footer">
                    <span>₹${product.priceINR}</span>
                    <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
                </div>
            </div>
        `;
        card.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart') || e.target.closest('.add-to-cart')) return;
            showProductDetails(product);
        });
        const addButton = card.querySelector('.add-to-cart');
        addButton.addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(product, e);
        });
        productsGrid.appendChild(card);
    });
}

function setFilter(filter) {
    currentFilter = filter;
    renderProducts();
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.getAttribute('data-filter') === filter) btn.classList.add('active');
        else btn.classList.remove('active');
    });
}

// ========== CART SIDEBAR ==========
function openCart() {
    document.getElementById('cartSidebar').classList.add('open');
    document.getElementById('overlay').classList.add('active');
}
function closeCart() {
    document.getElementById('cartSidebar').classList.remove('open');
    document.getElementById('overlay').classList.remove('active');
}

// ========== HERO ROTATION ==========
function startBackgroundRotation() {
    const hero = document.getElementById('hero');
    if (!hero) return;
    hero.style.backgroundImage = heroBackgrounds[0];
    bgInterval = setInterval(() => {
        currentBgIndex = (currentBgIndex + 1) % heroBackgrounds.length;
        hero.style.backgroundImage = heroBackgrounds[currentBgIndex];
    }, 4000);
}

// ========== SCROLL & NAV ==========
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function updateActiveNav() {
    const sections = ['hero', 'shop', 'about', 'contact'];
    const scrollPos = window.scrollY + 150;
    let active = 'hero';
    for (let sec of sections) {
        const element = document.getElementById(sec);
        if (element && scrollPos >= element.offsetTop && scrollPos < element.offsetTop + element.offsetHeight) {
            active = sec;
            break;
        }
    }
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('data-section') === active) link.classList.add('active');
        else link.classList.remove('active');
    });
}

// ========== NEWSLETTER ==========
function handleNewsletter() {
    const email = document.getElementById('newsletterEmail').value;
    const messageDiv = document.getElementById('subscribeMessage');
    if (!email || !email.includes('@')) {
        messageDiv.textContent = 'Please enter a valid email address.';
        messageDiv.style.color = '#ef4444';
        messageDiv.style.display = 'block';
        setTimeout(() => messageDiv.style.display = 'none', 3000);
        return;
    }
    messageDiv.textContent = '✨ Thanks! A petal of joy is on its way to your inbox.';
    messageDiv.style.color = '#10b981';
    messageDiv.style.display = 'block';
    document.getElementById('newsletterEmail').value = '';
    setTimeout(() => messageDiv.style.display = 'none', 4000);
}

// ========== PRODUCT DETAIL MODAL ==========
function showProductDetails(product) {
    const modal = document.getElementById('productModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalImage = document.getElementById('modalImage');
    const modalFragranceSpan = document.querySelector('#modalFragrance span');
    const modalBeautySpan = document.querySelector('#modalBeauty span');
    const modalSignificanceSpan = document.querySelector('#modalSignificance span');
    const modalPriceSpan = document.querySelector('#modalPrice span');

    modalTitle.textContent = product.name;
    modalImage.src = product.image;
    modalImage.alt = product.name;
    modalFragranceSpan.textContent = product.fragrance;
    modalBeautySpan.textContent = product.beauty;
    modalSignificanceSpan.textContent = product.significance;
    modalPriceSpan.textContent = `₹${product.priceINR}`;

    modal.style.display = 'block';
}

function closeModal() {
    const modal = document.getElementById('productModal');
    modal.style.display = 'none';
}

function highlightProduct(productId) {
    const card = document.querySelector(`.product-card[data-id="${productId}"]`);
    if (!card) return;

    // Scroll the card into view smoothly
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Remove existing highlight class
    card.classList.remove('highlight');
    // Force reflow to restart animations
    void card.offsetWidth;
    // Add highlight class
    card.classList.add('highlight');

    // Remove highlight after 4 seconds (enough time for animations)
    setTimeout(() => {
        card.classList.remove('highlight');
    }, 4000);
}

// ========== SEASONAL SPOTLIGHT COUNTDOWN ==========
function startCountdown() {
    const now = new Date();
    const target = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
    function update() {
        const diff = target - new Date();
        if (diff <= 0) {
            document.getElementById('countdown').innerHTML = "<span class='expired'>Offer ended</span>";
            return;
        }
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % 86400000) / 3600000);
        const mins = Math.floor((diff % 3600000) / 60000);
        const secs = Math.floor((diff % 60000) / 1000);
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(mins).padStart(2, '0');
        document.getElementById('seconds').textContent = String(secs).padStart(2, '0');
    }
    update();
    setInterval(update, 1000);
}

// ========== QUIZ ==========
function getRecommendation(occasion, color, mood) {
    const categories = {
        romantic: [1, 4],
        calm: [2],
        vibrant: [3],
        elegant: [5],
        luxury: [6]
    };
    let key = occasion;
    if (!categories[key]) key = mood;
    const ids = categories[key] || [1];
    return bouquetCollection.find(b => b.id === ids[0]);
}

function showQuizRecommendation(bouquet) {
    currentQuizRecommendation = bouquet;
    const resultDiv = document.getElementById('quizResult');
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `
        <strong>We recommend:</strong> ${bouquet.name}<br>
        <em>${bouquet.description}</em><br>
        <a href="#" id="quizShopLink">View in Shop →</a>
    `;

    const link = document.getElementById('quizShopLink');
    if (link) {
        const newLink = link.cloneNode(true);
        link.parentNode.replaceChild(newLink, link);
        newLink.addEventListener('click', (e) => {
            e.preventDefault();
            // Close quiz modal
            const quizModal = document.getElementById('quizModal');
            if (quizModal) quizModal.style.display = 'none';
            // Reset filter and scroll to shop
            setFilter('all');
            scrollToSection('shop');
            // Highlight the recommended product
            if (currentQuizRecommendation) {
                setTimeout(() => highlightProduct(currentQuizRecommendation.id), 500);
            }
        });
    }
}

function initQuiz() {
    const quizBtn = document.getElementById('quizFloater');
    const quizModal = document.getElementById('quizModal');
    const closeQuiz = document.getElementById('closeQuiz');
    const submitQuiz = document.getElementById('submitQuiz');

    if (quizBtn) {
        quizBtn.addEventListener('click', () => {
            quizModal.style.display = 'block';
            const resultDiv = document.getElementById('quizResult');
            if (resultDiv) {
                resultDiv.style.display = 'none';
                resultDiv.innerHTML = '';
            }
            currentQuizRecommendation = null;
        });
    }
    if (closeQuiz) {
        closeQuiz.addEventListener('click', () => quizModal.style.display = 'none');
    }
    window.addEventListener('click', (e) => {
        if (e.target === quizModal) quizModal.style.display = 'none';
    });
    if (submitQuiz) {
        submitQuiz.addEventListener('click', () => {
            const occasion = document.getElementById('occasion').value;
            const favColor = document.getElementById('favColor').value;
            const mood = document.getElementById('mood').value;
            const recommendation = getRecommendation(occasion, favColor, mood);
            showQuizRecommendation(recommendation);
        });
    }
}

// ========== CUSTOM ORDER FORM ==========
function initCustomOrderForm() {
    const form = document.getElementById('customOrderForm');
    const successDiv = document.getElementById('orderSuccess');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('orderName').value;
            const email = document.getElementById('orderEmail').value;
            const occasion = document.getElementById('orderOccasion').value;
            const flowers = document.getElementById('orderFlowers').value;
            const message = document.getElementById('orderMessage').value;
            console.log({ name, email, occasion, flowers, message });
            successDiv.style.display = 'block';
            form.reset();
            setTimeout(() => successDiv.style.display = 'none', 4000);
        });
    }
}

// ========== CHECKOUT MODAL ==========
function openCheckout() {
    if (cart.length === 0) return;
    const modal = document.getElementById('checkoutModal');
    const summaryDiv = document.getElementById('checkoutSummary');
    const totalDiv = document.getElementById('checkoutTotal');
    const giftMsg = document.getElementById('giftMessage')?.value || '';

    // Build order summary
    let summaryHtml = '';
    cart.forEach(item => {
        summaryHtml += `<p>${item.name} x ${item.quantity || 1} – ₹${item.priceINR * (item.quantity || 1)}</p>`;
    });
    if (giftMsg) {
        summaryHtml += `<p><strong>Gift Note:</strong> "${giftMsg}"</p>`;
    }
    summaryDiv.innerHTML = summaryHtml;

    const total = cart.reduce((sum, item) => sum + (item.priceINR * (item.quantity || 1)), 0);
    totalDiv.innerHTML = `Total: ₹${total.toFixed(2)}`;

    modal.style.display = 'block';
}

function closeCheckoutModal() {
    document.getElementById('checkoutModal').style.display = 'none';
}

function initCheckoutForm() {
    const form = document.getElementById('checkoutForm');
    const successDiv = document.getElementById('checkoutSuccess');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // Collect data
            const name = document.getElementById('checkoutName').value;
            const email = document.getElementById('checkoutEmail').value;
            const phone = document.getElementById('checkoutPhone').value;
            const address = document.getElementById('checkoutAddress').value;
            const giftMsg = document.getElementById('giftMessage')?.value || '';
            const items = cart.map(item => ({ name: item.name, quantity: item.quantity, price: item.priceINR }));
            const total = cart.reduce((sum, item) => sum + (item.priceINR * (item.quantity || 1)), 0);

            // Simulate order submission (replace with actual API call)
            console.log('Order placed:', { name, email, phone, address, giftMsg, items, total });

            // Show success message inside modal
            successDiv.style.display = 'block';
            successDiv.innerHTML = `✨ Thank you ${name}! Your order has been placed. You'll receive a confirmation email shortly.`;

            // Show pop-up alert
            alert("Order placed! Check your email for more details.");

            // Clear cart and close modals
            cart = [];
            saveCart();
            closeCheckoutModal();
            closeCart();
            form.reset();

            // Clear gift message
            if (document.getElementById('giftMessage')) {
                document.getElementById('giftMessage').value = '';
            }

            // Hide success message after 5 seconds
            setTimeout(() => successDiv.style.display = 'none', 5000);
        });
    }
}

// ========== EVENT LISTENERS ==========
function initEventListeners() {
    // Nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => scrollToSection(link.getAttribute('data-section')));
    });
    document.getElementById('homeBtn')?.addEventListener('click', () => scrollToSection('hero'));
    document.getElementById('exploreBtn')?.addEventListener('click', () => scrollToSection('shop'));
    document.getElementById('storyBtn')?.addEventListener('click', () => scrollToSection('about'));
    document.getElementById('scrollDown')?.addEventListener('click', () => scrollToSection('shop'));
    document.getElementById('cartIcon')?.addEventListener('click', openCart);
    document.getElementById('floatingCart')?.addEventListener('click', openCart);
    document.getElementById('closeCart')?.addEventListener('click', closeCart);
    document.getElementById('overlay')?.addEventListener('click', closeCart);

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => setFilter(btn.getAttribute('data-filter')));
    });

    // Newsletter
    document.getElementById('subscribeBtn')?.addEventListener('click', handleNewsletter);

    // Product modal close
    document.querySelector('.modal-close')?.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        const productModal = document.getElementById('productModal');
        if (e.target === productModal) closeModal();
    });

    // Checkout modal close
    document.getElementById('closeCheckout')?.addEventListener('click', closeCheckoutModal);
    window.addEventListener('click', (e) => {
        const checkoutModal = document.getElementById('checkoutModal');
        if (e.target === checkoutModal) closeCheckoutModal();
    });

    // Scroll spy
    window.addEventListener('scroll', updateActiveNav);

    // Spotlight button (highlights Golden Hour)
    document.getElementById('spotlightShopBtn')?.addEventListener('click', () => {
        setFilter('all');
        scrollToSection('shop');
        setTimeout(() => highlightProduct(3), 500);
    });
}

// ========== INITIALIZE APP ==========
function init() {
    loadCart();
    renderProducts();
    startBackgroundRotation();
    initEventListeners();
    updateActiveNav();
    startCountdown();
    initQuiz();
    initCustomOrderForm();
    initCheckoutForm();    // Initialize checkout form submission
}

document.addEventListener('DOMContentLoaded', init);