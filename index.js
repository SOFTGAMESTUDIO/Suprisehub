// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Product Data for Products Page
const products = [
    {
        id: 1,
        name: "Luxury Watch",
        price: 149.99,
        category: "anniversary",
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2F0Y2h8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
        description: "Elegant timepiece with leather strap and sapphire crystal."
    },
    {
        id: 2,
        name: "Leather Journal",
        price: 24.99,
        category: "birthday",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ym9va3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
        description: "Handcrafted leather journal with premium paper."
    },
    {
        id: 3,
        name: "Perfume Set",
        price: 79.99,
        category: "holiday",
        image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVyZnVtZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
        description: "Set of three signature fragrances for different occasions."
    },
    {
        id: 4,
        name: "Scented Candle Set",
        price: 34.99,
        category: "wedding",
        image: "https://m.media-amazon.com/images/I/91NA+x6Nn4L.jpg",
        description: "Set of three premium scented candles with natural wax."
    },
    {
        id: 5,
        name: "Personalized Necklace",
        price: 59.99,
        category: "anniversary",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmVja2xhY2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
        description: "Sterling silver necklace with customizable initial pendant."
    },
    {
        id: 6,
        name: "Gourmet Chocolate Box",
        price: 29.99,
        category: "birthday",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2hvY29sYXRlJTIwYm94fGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
        description: "Artisanal chocolate assortment in an elegant gift box."
    },
    {
        id: 7,
        name: "Wine Gift Set",
        price: 49.99,
        category: "holiday",
        image: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2luZSUyMGJvdHRsZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
        description: "Premium wine with matching glasses and accessories."
    },
    {
        id: 8,
        name: "Photo Frame Collage",
        price: 39.99,
        category: "wedding",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGhvdG8lMjBmcmFtZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
        description: "Set of three wooden frames for displaying cherished memories."
    }
];

// Display Products on Products Page
function displayProducts(productsToShow) {
    const productsGrid = document.getElementById('products-grid');
    
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = '<p class="no-products">No products found matching your criteria.</p>';
        return;
    }
    
    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">$${product.price.toFixed(2)}</p>
            <p class="description">${product.description}</p>
            <a href="#" class="btn-outline">View Details</a>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Filter Products
function filterProducts() {
    const categoryFilter = document.getElementById('category-filter');
    const priceFilter = document.getElementById('price-filter');
    const searchInput = document.getElementById('product-search');
    
    if (!categoryFilter || !priceFilter || !searchInput) return;
    
    function applyFilters() {
        const categoryValue = categoryFilter.value;
        const priceValue = priceFilter.value;
        const searchValue = searchInput.value.toLowerCase();
        
        let filteredProducts = products;
        
        // Filter by category
        if (categoryValue !== 'all') {
            filteredProducts = filteredProducts.filter(product => product.category === categoryValue);
        }
        
        // Filter by price
        if (priceValue !== 'all') {
            switch(priceValue) {
                case '0-25':
                    filteredProducts = filteredProducts.filter(product => product.price < 25);
                    break;
                case '25-50':
                    filteredProducts = filteredProducts.filter(product => product.price >= 25 && product.price <= 50);
                    break;
                case '50-100':
                    filteredProducts = filteredProducts.filter(product => product.price >= 50 && product.price <= 100);
                    break;
                case '100+':
                    filteredProducts = filteredProducts.filter(product => product.price > 100);
                    break;
            }
        }
        
        // Filter by search
        if (searchValue) {
            filteredProducts = filteredProducts.filter(product => 
                product.name.toLowerCase().includes(searchValue) || 
                product.description.toLowerCase().includes(searchValue)
            );
        }
        
        displayProducts(filteredProducts);
    }
    
    categoryFilter.addEventListener('change', applyFilters);
    priceFilter.addEventListener('change', applyFilters);
    searchInput.addEventListener('input', applyFilters);
    
    // Initial display
    displayProducts(products);
}

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // In a real application, you would send this data to a server
        // For this demo, we'll just show an alert
        alert(`Thank you, ${name}! Your message has been sent. We'll get back to you soon.`);
        
        // Reset form
        contactForm.reset();
    });
}

// Countdown Timer for Special Offers
function updateCountdown() {
    const countdownElement = document.querySelector('.countdown-timer');
    
    if (!countdownElement) return;
    
    // Set the target date (7 days from now)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7);
    
    function update() {
        const now = new Date();
        const difference = targetDate - now;
        
        if (difference <= 0) {
            // Countdown finished
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }
        
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    }
    
    // Update immediately and then every second
    update();
    setInterval(update, 1000);
}

// Newsletter Form Submission
const newsletterForms = document.querySelectorAll('.newsletter-form');
newsletterForms.forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        // In a real application, you would send this to a server
        alert(`Thank you for subscribing with ${email}! You'll receive our latest offers soon.`);
        
        // Reset form
        this.reset();
    });
});

// Initialize functions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    filterProducts();
    updateCountdown();
});