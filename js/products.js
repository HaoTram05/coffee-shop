/* ========================================
   PRODUCTS DATA
   ======================================== */

/* Dữ liệu sản phẩm - 19 sản phẩm */
const products = [
    /* Hạt Coffee - 5 sản phẩm */
    {
        id: 1,
        name: 'Coffee Arabica Đà Lạt',
        category: 'hat-cafe',
        subcategory: 'Arabica',
        price: 250000,
        originalPrice: 300000,
        unit: '500g',
        image: 'img/Hat_coffee/OIP.jpg',
        rating: 4.8,
        reviewCount: 120,
        status: 'in_stock',
        isNew: false,
        isSale: true,
        isFeatured: true,
        description: 'Hạt coffee Arabica nguyên chất từ Đà Lạt, hương vị đậm đà, thơm ngon',
        origin: 'Đà Lạt, Lâm Đồng',
        roastLevel: 'Medium Roast',
        flavor: 'Hoa quả, mật ong, caramel',
        shelfLife: '12 tháng'
    },
    {
        id: 2,
        name: 'Coffee Robusta Buôn Ma Thuột',
        category: 'hat-cafe',
        subcategory: 'Robusta',
        price: 180000,
        originalPrice: 200000,
        unit: '500g',
        image: 'img/Hat_coffee/OIP (1).jpg',
        rating: 4.7,
        reviewCount: 95,
        status: 'in_stock',
        isNew: false,
        isSale: true,
        isFeatured: true,
        description: 'Hạt Robusta cao cấp từ Buôn Ma Thuột, vị đắng đậm, caffeine cao',
        origin: 'Buôn Ma Thuột, Đắk Lắk',
        roastLevel: 'Dark Roast',
        flavor: 'Chocolate đắng, hạt dẻ rang',
        shelfLife: '12 tháng'
    },
    {
        id: 3,
        name: 'Coffee Culi Đặc Biệt',
        category: 'hat-cafe',
        subcategory: 'Culi',
        price: 320000,
        originalPrice: 0,
        unit: '500g',
        image: 'img/Hat_coffee/OIP (2).jpg',
        rating: 4.9,
        reviewCount: 85,
        status: 'in_stock',
        isNew: true,
        isSale: false,
        isFeatured: true,
        description: 'Hạt culi tròn trịa, hương vị độc đáo, hiếm có',
        origin: 'Tây Nguyên',
        roastLevel: 'Medium Dark',
        flavor: 'Sô-cô-la, caramel, vani',
        shelfLife: '12 tháng'
    },
    {
        id: 4,
        name: 'Coffee Blend Đặc Biệt',
        category: 'hat-cafe',
        subcategory: 'Blend',
        price: 210000,
        originalPrice: 0,
        unit: '500g',
        image: 'img/Hat_coffee/OIP (3).jpg',
        rating: 4.6,
        reviewCount: 110,
        status: 'in_stock',
        isNew: false,
        isSale: false,
        isFeatured: true,
        description: 'Hỗn hợp Arabica và Robusta cân bằng hoàn hảo',
        origin: 'Việt Nam',
        roastLevel: 'Medium Roast',
        flavor: 'Cân bằng, hài hòa',
        shelfLife: '12 tháng'
    },
    {
        id: 5,
        name: 'Coffee Arabica Sơn La',
        category: 'hat-cafe',
        subcategory: 'Arabica',
        price: 280000,
        originalPrice: 0,
        unit: '500g',
        image: 'img/Hat_coffee/OIP (4).jpg',
        rating: 4.7,
        reviewCount: 78,
        status: 'in_stock',
        isNew: true,
        isSale: false,
        isFeatured: false,
        description: 'Arabica độc đáo từ cao nguyên Sơn La',
        origin: 'Sơn La',
        roastLevel: 'Light Roast',
        flavor: 'Hoa, cam quýt, mật ong',
        shelfLife: '12 tháng'
    },

    /* Bột Coffee - 3 sản phẩm */
    {
        id: 6,
        name: 'Bột Espresso Ý',
        category: 'bot-cafe',
        subcategory: 'Espresso',
        price: 195000,
        originalPrice: 220000,
        unit: '500g',
        image: 'img/Bot_coffee/OIP (5).jpg',
        rating: 4.8,
        reviewCount: 145,
        status: 'in_stock',
        isNew: false,
        isSale: true,
        isFeatured: true,
        description: 'Bột espresso xay mịn, pha máy tuyệt vời',
        origin: 'Blend Ý',
        roastLevel: 'Dark Roast',
        flavor: 'Đậm đà, crema dày',
        shelfLife: '6 tháng'
    },
    {
        id: 7,
        name: 'Bột Cappuccino 3in1',
        category: 'bot-cafe',
        subcategory: 'Cappuccino',
        price: 120000,
        originalPrice: 0,
        unit: '500g',
        image: 'img/Bot_coffee/OIP (6).jpg',
        rating: 4.5,
        reviewCount: 200,
        status: 'in_stock',
        isNew: false,
        isSale: false,
        isFeatured: true,
        description: 'Bột cappuccino pha sẵn, tiện lợi, thơm ngon',
        origin: 'Việt Nam',
        roastLevel: 'Medium',
        flavor: 'Sữa, coffee, cân bằng',
        shelfLife: '8 tháng'
    },
    {
        id: 8,
        name: 'Bột Latte Premium',
        category: 'bot-cafe',
        subcategory: 'Latte',
        price: 150000,
        originalPrice: 0,
        unit: '500g',
        image: 'img/Bot_coffee/OIP (7).jpg',
        rating: 4.7,
        reviewCount: 132,
        status: 'in_stock',
        isNew: true,
        isSale: false,
        isFeatured: false,
        description: 'Bột latte mịn màng, vị sữa hài hòa',
        origin: 'Việt Nam',
        roastLevel: 'Medium',
        flavor: 'Sữa, coffee nhẹ nhàng',
        shelfLife: '8 tháng'
    },

    /* Máy Pha - 4 sản phẩm */
    {
        id: 9,
        name: 'Máy Pha Espresso Delonghi',
        category: 'may-pha',
        subcategory: 'Máy Espresso',
        price: 8500000,
        originalPrice: 9500000,
        unit: '1 máy',
        image: 'img/May_pha_coffee/marzocco.webp',
        rating: 4.9,
        reviewCount: 42,
        status: 'in_stock',
        isNew: false,
        isSale: true,
        isFeatured: true,
        description: 'Máy pha espresso cao cấp từ Delonghi, chính hãng',
        origin: 'Ý',
        roastLevel: '',
        flavor: 'Áp suất 15 bar, công suất 1450W',
        shelfLife: 'Bảo hành 24 tháng'
    },
    {
        id: 10,
        name: 'Máy Pha Drip Hario',
        category: 'may-pha',
        subcategory: 'Máy Drip',
        price: 1200000,
        originalPrice: 0,
        unit: '1 máy',
        image: 'img/May_pha_coffee/May_1.webp',
        rating: 4.7,
        reviewCount: 65,
        status: 'in_stock',
        isNew: false,
        isSale: false,
        isFeatured: true,
        description: 'Máy pha drip coffee Hario V60, chất liệu thủy tinh',
        origin: 'Nhật Bản',
        roastLevel: '',
        flavor: 'Manual, chất liệu cao cấp',
        shelfLife: 'Bảo hành 12 tháng'
    },
    {
        id: 11,
        name: 'Máy Xay Coffee Hario Mini',
        category: 'may-pha',
        subcategory: 'Máy Xay',
        price: 650000,
        originalPrice: 0,
        unit: '1 máy',
        image: 'img/May_pha_coffee/may_doi.webp',
        rating: 4.6,
        reviewCount: 58,
        status: 'in_stock',
        isNew: true,
        isSale: false,
        isFeatured: false,
        description: 'Máy xay tay cầm nhỏ gọn, xay mịn đều',
        origin: 'Nhật Bản',
        roastLevel: '',
        flavor: 'Ceramic burr, xay mịn',
        shelfLife: 'Bảo hành 12 tháng'
    },
    {
        id: 12,
        name: 'Máy Espresso Breville',
        category: 'may-pha',
        subcategory: 'Máy Espresso',
        price: 12500000,
        originalPrice: 0,
        unit: '1 máy',
        image: 'img/May_pha_coffee/Smeg.webp',
        rating: 5.0,
        reviewCount: 28,
        status: 'in_stock',
        isNew: true,
        isSale: false,
        isFeatured: true,
        description: 'Máy espresso chuyên nghiệp Breville, tự động',
        origin: 'Úc',
        roastLevel: '',
        flavor: 'PID điều nhiệt, áp 15 bar',
        shelfLife: 'Bảo hành 36 tháng'
    },

    /* Dụng Cụ - 7 sản phẩm */
    {
        id: 13,
        name: 'Phin Pha Coffee Nhôm',
        category: 'dung-cu',
        subcategory: 'Phin',
        price: 45000,
        originalPrice: 0,
        unit: '1 cái',
        image: 'img/Dung_cu/Bo_loc.jpg',
        rating: 4.4,
        reviewCount: 230,
        status: 'in_stock',
        isNew: false,
        isSale: false,
        isFeatured: true,
        description: 'Phin pha coffee truyền thống Việt Nam',
        origin: 'Việt Nam',
        roastLevel: '',
        flavor: 'Nhôm nguyên chất, size M',
        shelfLife: 'Không thời hạn'
    },
    {
        id: 14,
        name: 'Giấy Lọc V60 (100 tờ)',
        category: 'dung-cu',
        subcategory: 'Giấy Lọc',
        price: 65000,
        originalPrice: 0,
        unit: '100 tờ',
        image: 'img/Dung_cu/giay_loc_v60.jpg',
        rating: 4.7,
        reviewCount: 185,
        status: 'in_stock',
        isNew: false,
        isSale: false,
        isFeatured: true,
        description: 'Giấy lọc coffee Hario V60 size 02',
        origin: 'Nhật Bản',
        roastLevel: '',
        flavor: 'Giấy trắng không tẩy',
        shelfLife: 'Không thời hạn'
    },
    {
        id: 15,
        name: 'Cân Điện Tử Coffee',
        category: 'dung-cu',
        subcategory: 'Phụ Kiện',
        price: 380000,
        originalPrice: 0,
        unit: '1 cái',
        image: 'img/Dung_cu/ventozi.jpg',
        rating: 4.8,
        reviewCount: 112,
        status: 'in_stock',
        isNew: true,
        isSale: false,
        isFeatured: true,
        description: 'Cân điện tử chính xác 0.1g, có timer',
        origin: 'Trung Quốc',
        roastLevel: '',
        flavor: 'Màn hình LED, pin sạc',
        shelfLife: 'Bảo hành 12 tháng'
    },
    {
        id: 16,
        name: 'Tamper Espresso 51mm',
        category: 'dung-cu',
        subcategory: 'Phụ Kiện',
        price: 250000,
        originalPrice: 0,
        unit: '1 cái',
        image: 'img/Dung_cu/pesado.jpg',
        rating: 4.6,
        reviewCount: 67,
        status: 'in_stock',
        isNew: false,
        isSale: false,
        isFeatured: false,
        description: 'Tamper nén bột coffee espresso chuyên nghiệp',
        origin: 'Việt Nam',
        roastLevel: '',
        flavor: 'Inox 304, đế phẳng',
        shelfLife: 'Không thời hạn'
    },
    {
        id: 17,
        name: 'Bình Đựng Sữa Barista',
        category: 'dung-cu',
        subcategory: 'Phụ Kiện',
        price: 180000,
        originalPrice: 220000,
        unit: '1 cái',
        image: 'img/Dung_cu/barista.jpg',
        rating: 4.5,
        reviewCount: 98,
        status: 'in_stock',
        isNew: false,
        isSale: true,
        isFeatured: false,
        description: 'Bình đánh sữa inox cao cấp 600ml',
        origin: 'Việt Nam',
        roastLevel: '',
        flavor: 'Inox 304, vòi nhọn',
        shelfLife: 'Không thời hạn'
    },
    {
        id: 18,
        name: 'Nhiệt Kế Coffee',
        category: 'dung-cu',
        subcategory: 'Phụ Kiện',
        price: 125000,
        originalPrice: 0,
        unit: '1 cái',
        image: 'img/Dung_cu/nhiet_ke.jpg',
        rating: 4.4,
        reviewCount: 54,
        status: 'in_stock',
        isNew: false,
        isSale: false,
        isFeatured: false,
        description: 'Nhiệt kế đo nhiệt độ nước pha coffee',
        origin: 'Trung Quốc',
        roastLevel: '',
        flavor: 'Thang đo 0-100°C',
        shelfLife: 'Bảo hành 6 tháng'
    },
    {
        id: 19,
        name: 'Hũ Đựng Coffee Khí Kín',
        category: 'dung-cu',
        subcategory: 'Phụ Kiện',
        price: 195000,
        originalPrice: 0,
        unit: '1 cái',
        image: 'img/Dung_cu/MK4.jpg',
        rating: 4.7,
        reviewCount: 142,
        status: 'in_stock',
        isNew: true,
        isSale: false,
        isFeatured: false,
        description: 'Hũ thủy tinh đựng coffee, van 1 chiều',
        origin: 'Việt Nam',
        roastLevel: '',
        flavor: 'Thủy tinh, dung tích 500g',
        shelfLife: 'Không thời hạn'
    }
];

/* Hàm lấy sản phẩm nổi bật */
function getFeaturedProducts() {
    return products.filter(p => p.isFeatured).slice(0, 8);
}

/* Hàm lấy sản phẩm theo category */
function getProductsByCategory(category) {
    if (category === 'all' || !category) {
        return products;
    }
    return products.filter(p => p.category === category);
}

/* Hàm tìm kiếm sản phẩm */
function searchProducts(keyword) {
    keyword = keyword.toLowerCase().trim();
    if (!keyword) return products;
    
    return products.filter(p => 
        p.name.toLowerCase().includes(keyword) ||
        p.description.toLowerCase().includes(keyword) ||
        p.category.toLowerCase().includes(keyword)
    );
}

/* Hàm sắp xếp sản phẩm */
function sortProducts(products, sortType) {
    const sorted = [...products];
    
    switch(sortType) {
        case 'name-asc':
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        case 'name-desc':
            return sorted.sort((a, b) => b.name.localeCompare(a.name));
        case 'price-asc':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-desc':
            return sorted.sort((a, b) => b.price - a.price);
        default:
            return sorted;
    }
}

/* Hàm lấy sản phẩm theo ID */
function getProductById(id) {
    return products.find(p => p.id === parseInt(id));
}

/* Hàm lấy sản phẩm liên quan */
function getRelatedProducts(productId, category, limit = 4) {
    return products
        .filter(p => p.id !== productId && p.category === category)
        .slice(0, limit);
}

/* Hàm format giá VND */
function formatPrice(price) {
    return price.toLocaleString('vi-VN') + 'đ';
}

/* Hàm tạo HTML cho sao đánh giá */
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let starsHTML = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '⭐';
    }
    
    if (hasHalfStar) {
        starsHTML += '⭐';
    }
    
    return starsHTML;
}
