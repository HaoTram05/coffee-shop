/* ========================================
   MAIN JAVASCRIPT
   ======================================== */

/* Mobile Menu Toggle */
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navbar = document.getElementById('navbar');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
        navbar.classList.toggle('active');
    });
}

/* Đóng menu khi click vào link */
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        if (window.innerWidth <= 767) {
            navbar.classList.remove('active');
        }
    });
});

/* Sticky Header */
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

/* Render Featured Products trên trang chủ */
if (document.getElementById('featuredProductGrid')) {
    renderFeaturedProducts();
}

function renderFeaturedProducts() {
    const grid = document.getElementById('featuredProductGrid');
    const featured = getFeaturedProducts();
    
    grid.innerHTML = featured.map(product => createProductCard(product)).join('');
    
    /* Thêm sự kiện click cho product cards */
    addProductCardListeners();
}

/* Tạo HTML cho product card */
function createProductCard(product) {
    const discount = product.originalPrice ? 
        Math.round((1 - product.price / product.originalPrice) * 100) : 0;
    
    let badgeHTML = '';
    if (product.isSale) {
        badgeHTML = `<span class="product-badge badge-sale">-${discount}%</span>`;
    } else if (product.isNew) {
        badgeHTML = '<span class="product-badge badge-new">MỚI</span>';
    }
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${badgeHTML}
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${generateStars(product.rating)}</span>
                    <span class="rating-count">(${product.reviewCount})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">${formatPrice(product.price)}</span>
                    ${product.originalPrice ? `
                        <span class="original-price">${formatPrice(product.originalPrice)}</span>
                    ` : ''}
                </div>
                <span class="product-unit">${product.unit}</span>
            </div>
        </div>
    `;
}

/* Thêm event listener cho product cards */
function addProductCardListeners() {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            openProductModal(productId);
        });
    });
}

/* Mở modal sản phẩm */
function openProductModal(productId) {
    const product = getProductById(productId);
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    /* Tạo HTML cho modal */
    modalBody.innerHTML = `
        <div class="modal-image-section">
            <div class="modal-main-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
        </div>
        <div class="modal-info-section">
            <h2>${product.name}</h2>
            <div class="product-rating">
                <span class="stars">${generateStars(product.rating)}</span>
                <span class="rating-count">(${product.reviewCount} đánh giá)</span>
            </div>
            <div class="product-price">
                <span class="current-price">${formatPrice(product.price)}</span>
                ${product.originalPrice ? `
                    <span class="original-price">${formatPrice(product.originalPrice)}</span>
                    <span class="discount-percent">-${Math.round((1 - product.price / product.originalPrice) * 100)}%</span>
                ` : ''}
            </div>
            <p class="modal-description">${product.description}</p>
            
            <div class="product-details">
                <div class="detail-row">
                    <span class="detail-label">Xuất xứ:</span>
                    <span class="detail-value">${product.origin}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Đơn vị:</span>
                    <span class="detail-value">${product.unit}</span>
                </div>
                ${product.roastLevel ? `
                <div class="detail-row">
                    <span class="detail-label">Rang:</span>
                    <span class="detail-value">${product.roastLevel}</span>
                </div>
                ` : ''}
                <div class="detail-row">
                    <span class="detail-label">Hương vị:</span>
                    <span class="detail-value">${product.flavor}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Hạn sử dụng:</span>
                    <span class="detail-value">${product.shelfLife}</span>
                </div>
            </div>
        </div>
    `;
    
    /* Thêm sản phẩm liên quan */
    const related = getRelatedProducts(product.id, product.category);
    if (related.length > 0) {
        modalBody.innerHTML += `
            <div class="related-products">
                <h3>Sản Phẩm Liên Quan</h3>
                <div class="product-grid">
                    ${related.map(p => createProductCard(p)).join('')}
                </div>
            </div>
        `;
    }
    
    /* Hiển thị modal */
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    /* Thêm listener cho sản phẩm liên quan */
    setTimeout(() => {
        addProductCardListeners();
    }, 100);
}

/* Đóng modal */
function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

/* Event listener cho nút đóng modal */
if (document.getElementById('modalClose')) {
    document.getElementById('modalClose').addEventListener('click', closeProductModal);
}

/* Đóng modal khi click bên ngoài */
if (document.getElementById('productModal')) {
    document.getElementById('productModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeProductModal();
        }
    });
}

/* Đóng modal khi nhấn ESC */
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProductModal();
    }
});

/* Smooth Scroll cho các link anchor */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* Animation on Scroll */
function animateOnScroll() {
    const elements = document.querySelectorAll('.product-card, .category-card, .value-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'all 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(el => observer.observe(el));
}

/* Chạy animation khi trang load xong */
window.addEventListener('load', animateOnScroll);