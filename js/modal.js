/* ========================================
   MODAL & PRODUCTS PAGE JAVASCRIPT
   ======================================== */

/* Products Page - Render tất cả sản phẩm */
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('productGrid')) {
        initProductsPage();
    }
});

let currentProducts = products;
let currentCategory = 'all';
let currentSort = 'default';
let currentSearch = '';

function initProductsPage() {
    /* Lấy category từ URL nếu có */
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    
    if (categoryParam) {
        currentCategory = categoryParam;
        /* Đánh dấu radio button tương ứng */
        const radio = document.querySelector(`input[name="category"][value="${categoryParam}"]`);
        if (radio) radio.checked = true;
    }
    
    /* Render sản phẩm ban đầu */
    updateProductDisplay();
    
    /* Event listeners */
    setupFilterListeners();
    
    /* Category Banner Cards click */
    setupCategoryBannerListeners();
}

function setupCategoryBannerListeners() {
    const categoryCards = document.querySelectorAll('.category-banner-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            currentCategory = category;
            
            /* Update radio button */
            const radio = document.querySelector(`input[name="category"][value="${category}"]`);
            if (radio) radio.checked = true;
            
            /* Update display */
            updateProductDisplay();
            
            /* Scroll to products */
            document.querySelector('.products-page').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

function setupFilterListeners() {
    /* Category Filter */
    const categoryRadios = document.querySelectorAll('input[name="category"]');
    categoryRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            currentCategory = this.value;
            updateProductDisplay();
        });
    });
    
    /* Search Input */
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            currentSearch = this.value;
            updateProductDisplay();
        });
    }
    
    /* Sort Select */
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            currentSort = this.value;
            updateProductDisplay();
        });
    }
}

function updateProductDisplay() {
    /* Lọc theo category */
    let filtered = getProductsByCategory(currentCategory);
    
    /* Tìm kiếm */
    if (currentSearch) {
        filtered = searchProducts(currentSearch);
        /* Nếu có search, bỏ qua category filter */
        if (currentCategory !== 'all') {
            filtered = filtered.filter(p => p.category === currentCategory);
        }
    }
    
    /* Sắp xếp */
    filtered = sortProducts(filtered, currentSort);
    
    currentProducts = filtered;
    
    /* Render */
    renderProducts(filtered);
    
    /* Update count */
    updateProductCount(filtered.length);
}

function renderProducts(productsList) {
    const grid = document.getElementById('productGrid');
    const noResults = document.getElementById('noResults');
    
    if (productsList.length === 0) {
        grid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }
    
    grid.style.display = 'grid';
    noResults.style.display = 'none';
    
    grid.innerHTML = productsList.map(product => createProductCard(product)).join('');
    
    /* Thêm event listeners */
    addProductCardListeners();
}

function updateProductCount(count) {
    const countEl = document.getElementById('productCount');
    if (countEl) {
        if (currentSearch) {
            countEl.textContent = `Tìm thấy ${count} sản phẩm cho "${currentSearch}"`;
        } else if (currentCategory !== 'all') {
            const categoryName = getCategoryName(currentCategory);
            countEl.textContent = `${count} sản phẩm trong danh mục ${categoryName}`;
        } else {
            countEl.textContent = `Hiển thị tất cả ${count} sản phẩm`;
        }
    }
}

function getCategoryName(category) {
    const names = {
        'hat-cafe': 'Hạt Coffee',
        'bot-cafe': 'Bột Coffee',
        'may-pha': 'Máy Pha',
        'dung-cu': 'Dụng Cụ'
    };
    return names[category] || 'Tất cả';
}