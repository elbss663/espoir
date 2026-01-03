// Product Data
const products = [
    {
        id: 1,
        name: "شيخ زايد عود",
        price: 350,
        originalPrice: 450,
        category: "perfumes-men",
        images: ["img/sheikh-zayed-oud-1.jpg", "img/sheikh-zayed-oud-2.jpg"],
        description: "عطر شيخ زايد عود من أرض الزعفران - عطر فاخر يجمع بين أصالة العود الشرقي وروعة التركيبة العربية. رائحة قوية وثابتة تدوم طويلاً.",
        specs: ["100ml - Eau de Parfum", "تركيز 80%", "عود طبيعي", "رائحة شرقية فاخرة", "يدوم أكثر من 12 ساعة"],
        isNew: true
    },
    {
        id: 2,
        name: "Girls Hello - طقم عطور نسائي",
        price: 280,
        originalPrice: 380,
        category: "perfumes-women",
        images: ["img/girls-hello-1.jpg", "img/girls-hello-2.jpg", "img/girls-hello-3.jpg", "img/girls-hello-4.jpg"],
        description: "طقم عطور نسائي فاخر يحتوي على 4 عطور مميزة: Black Opera، COOC Mademoiselle، Beauty، و J'adore. هدية مثالية للمرأة العصرية.",
        specs: ["4 عطور في علبة واحدة", "Eau de Parfum", "روائح فرنسية فاخرة", "تغليف هدية أنيق", "مناسب لجميع المناسبات"],
        isNew: true
    },
    {
        id: 3,
        name: "قصة Gissah - One & Only",
        price: 1200,
        originalPrice: 2000,
        category: "perfumes-women",
        images: ["img/gissah-1.jpg", "img/gissah-2.jpg"],
        description: "عطر قصة One & Only النسائي الفاخر - تحفة عطرية بتصميم وردي أنيق. رائحة زهرية ساحرة تجمع بين الورد الدمشقي والياسمين مع لمسات من المسك الأبيض.",
        specs: ["100ml - Eau de Parfum", "تصميم فاخر باللون الوردي", "رائحة زهرية رومانسية", "علبة هدية فاخرة", "يدوم أكثر من 10 ساعات"],
        isNew: true
    },
    {
        id: 4,
        name: "Fragrance Hello - طقم عطور نسائي فاخر",
        price: 320,
        originalPrice: 450,
        category: "perfumes-women",
        images: ["img/fragrance-hello-1.jpg", "img/fragrance-hello-2.jpg"],
        description: "طقم عطور نسائي فاخر يحتوي على 4 عطور مميزة: Miss Dior، Maroussia، Pink Chill، وعطرين آخرين بتصميم أنيق. رائحة رومانسية تجمع بين الورد والياسمين والفانيليا. هدية مثالية للمرأة الأنيقة.",
        specs: ["4 عطور في علبة واحدة", "10ml لكل عطر - Eau de Parfum", "روائح فرنسية فاخرة", "تغليف هدية أنيق باللون الوردي", "مناسب للهدايا والمناسبات خاصة"],
        isNew: true
    },
    {
        id: 5,
        name: "Al Haramain - طقم هدايا فاخر",
        price: 450,
        originalPrice: 650,
        category: "perfumes-men",
        images: ["img/al-haramain-1.jpg", "img/al-haramain-2.jpg", "img/al-haramain-3.jpg"],
        description: "طقم هدايا الحرمين الفاخر - تجربة عطرية متكاملة تجمع بين أصالة العود الشرقي والرقي العصري. يحتوي الطقم على عطر مركز، بخاخ جسم، ولوشن معطر، بتغليف ملكي أنيق.",
        specs: ["طقم مكون من 3 قطع", "عطر مركز ثابت", "بخاخ جسم منعش", "لوشن معطر للبشرة", "تغليف هدايا فاخر بألوان ملكية"],
        isNew: true
    },
    {
        id: 6,
        name: "Fragrance Men - طقم عطور رجالي فاخر",
        price: 290,
        originalPrice: 390,
        category: "perfumes-men",
        images: ["img/fragrance-men-1.jpg", "img/fragrance-men-2.jpg", "img/fragrance-men-3.jpg"],
        description: "طقم عطور رجالي فاخر يحتوي على 4 عطور مميزة: Classic Blue، S. Olivier، Armando Olivier، و Hugo. مجموعة متكاملة تناسب جميع الأذواق والمناسبات، من الروائح المنعشة إلى الخشبية الدافئة. هدية مثالية للرجل العصري.",
        specs: ["4 عطور في علبة واحدة", "Eau de Parfum", "مجموعة متنوعة (منعشة، خشبية، شرقية)", "علبة هدايا فضية أنيقة", "ثبات عالي ورائحة جذابة"],
        isNew: true
    },
    {
        id: 7,
        name: "أوراق بوكر ذهبية فاخرة - تصميم 100 دولار",
        price: 99,
        originalPrice: 150,
        category: "accessories",
        images: ["img/gold-cards-1.jpg", "img/gold-cards-2.jpg", "img/gold-cards-3.jpg"],
        description: "أوراق لعب بوكر فاخرة مطلية بالذهب 24 قيراط مع تصميم ورقة 100 دولار الأمريكية. مصنوعة من البلاستيك PET عالي الجودة، مقاومة للماء والتمزق. تأتي في علبة هدايا أنيقة. مثالية لليالي البوكر الفاخرة أو كهدية مميزة للأصدقاء.",
        specs: ["54 ورقة (52 + 2 جوكر)", "مطلية بطبقة ذهب 24K", "مقاومة للماء والتمزق", "تصميم 100 دولار على الظهر", "علبة هدايا ذهبية فاخرة"],
        isNew: true
    },
    {
        id: 8,
        name: "طقم شخصيات بوكيمون - 24 قطعة",
        price: 149,
        originalPrice: 220,
        category: "accessories",
        images: ["img/pokemon-set-1.jpg", "img/pokemon-set-2.jpg"],
        description: "طقم شخصيات بوكيمون الرائع يحتوي على 24 شخصية صغيرة متنوعة من عالم البوكيمون المحبوب. يضم الطقم شخصيات مشهورة مثل بيكاتشو، بولباسور، شارماندر، سكويرتل وغيرها. تأتي في علبة هدايا جميلة مثالية كهدية للأطفال من عمر 3 سنوات فما فوق.",
        specs: ["24 شخصية صغيرة متنوعة", "يضم بيكاتشو وشخصيات مشهورة", "مناسب للأطفال +3 سنوات", "علبة هدايا ملونة جميلة", "مصنوع من بلاستيك آمن وعالي الجودة"],
        isNew: true
    },
    {
        id: 9,
        name: "زي سبايدرمان للأطفال مع قناع",
        price: 129,
        originalPrice: 180,
        category: "kids-clothes",
        images: ["img/spiderman-costume-1.jpg", "img/spiderman-costume-2.jpg"],
        description: "زي سبايدرمان الكامل للأطفال يتضمن بلوزة بأكمام طويلة، بنطلون مريح، وقناع رأس كامل. تصميم احترافي بألوان أحمر وأزرق زاهية مع طباعة شبكة العنكبوت المميزة. مثالي للحفلات التنكرية، الهالوين، أو اللعب اليومي. مصنوع من قماش مريح وآمن للأطفال.",
        specs: ["طقم كامل: بلوزة + بنطلون + قناع", "ألوان أحمر وأزرق زاهية", "قماش قطني مريح وآمن", "مناسب للأطفال 3-10 سنوات", "مثالي للحفلات والهالوين"],
        isNew: true
    },
    {
        id: 10,
        name: "طقم شخصيات ستيتش ديزني - 24 قطعة",
        price: 159,
        originalPrice: 230,
        category: "accessories",
        images: ["img/stitch-set-1.jpg", "img/stitch-set-2.jpg"],
        description: "طقم شخصيات ستيتش الرائع من ديزني يحتوي على 24 شخصية صغيرة متنوعة من الشخصية المحبوبة ستيتش وأصدقائه. كل شخصية بتصميم مختلف وألوان زاهية. علبة Blind Box للمفاجآت - مثالية كهدية للأطفال ومحبي ديزني. مصنوعة من PVC عالي الجودة.",
        specs: ["24 شخصية صغيرة متنوعة", "يضم ستيتش وAngel بتصاميم مختلفة", "مناسب للأطفال +3 سنوات", "علبة Blind Box للمفاجآت", "مصنوع من PVC آمن وعالي الجودة"],
        isNew: true
    },
    {
        id: 11,
        name: "طقم ساعة رجالية فاخرة - أسود كلاسيكي",
        price: 199,
        originalPrice: 280,
        category: "watches",
        images: ["img/watch-black-1.jpg"],
        description: "طقم ساعة رجالية أنيقة مع أساور جلدية متعددة. ساعة كوارتز بميناء أبيض وإطار فضي مع حزام جلدي رمادي. يأتي مع 4 أساور جلدية مضفرة بألوان سوداء ورمادية. تصميم عصري يناسب جميع المناسبات. يأتي في علبة هدايا أنيقة.",
        specs: ["ساعة كوارتز دقيقة", "حزام جلدي مريح", "4 أساور جلدية مضفرة", "علبة هدايا فاخرة", "مقاومة للماء"],
        isNew: true
    },
    {
        id: 12,
        name: "طقم ساعة رجالية فاخرة - أزرق LaiBin",
        price: 219,
        originalPrice: 320,
        category: "watches",
        images: ["img/watch-blue-1.jpg"],
        description: "طقم ساعة LaiBin الفاخرة بميناء أزرق أنيق مع كرونوغراف. حزام جلدي أسود فاخر مع أساور بألوان أحمر وأسود. تصميم راقي يعكس الذوق الرفيع. يأتي في علبة هدايا سوداء مخملية فخمة مع شعار العلامة التجارية.",
        specs: ["ساعة كوارتز كرونوغراف", "ميناء أزرق أنيق", "3 أساور ملونة", "علبة LaiBin فاخرة", "حزام جلدي أسود"],
        isNew: true
    },
    {
        id: 13,
        name: "طقم ساعة رجالية فاخرة - ذهبي ملكي",
        price: 249,
        originalPrice: 350,
        category: "watches",
        images: ["img/watch-gold-1.jpg"],
        description: "طقم ساعة ذهبية فاخرة بتصميم ملكي راقي. ميناء أبيض مع إطار ذهبي لامع وكرونوغراف أنيق. حزام جلدي أسود مع أساور حمراء مضفرة. يأتي في علبة خشبية فاخرة تضفي لمسة من الفخامة والأناقة.",
        specs: ["إطار ذهبي لامع", "كرونوغراف أنيق", "حزام جلدي أسود", "أساور حمراء مضفرة", "علبة خشبية فاخرة"],
        isNew: true
    },
    {
        id: 14,
        name: "طقم ساعة رجالية فاخرة - أخضر عصري",
        price: 199,
        originalPrice: 290,
        category: "watches",
        images: ["img/watch-green-1.jpg"],
        description: "طقم ساعة عصرية بحزام أخضر مميز وميناء أبيض أنيق. تصميم رياضي أنيق مع كرونوغراف. يأتي مع أساور خرز خضراء وسوار جلدي مضفر بألوان طبيعية. مثالي للإطلالة اليومية العصرية.",
        specs: ["حزام أخضر مميز", "ميناء أبيض كلاسيكي", "أساور خرز ملونة", "سوار جلدي مضفر", "علبة هدايا أنيقة"],
        isNew: true
    },
    {
        id: 15,
        name: "ساعة رجالية جلدية - كلاسيك أسود",
        price: 169,
        originalPrice: 240,
        category: "watches",
        images: ["img/watch-leather-1.jpg"],
        description: "ساعة رجالية كلاسيكية بحزام جلدي أسود مضفر مزدوج. ميناء أبيض أنيق مع كرونوغراف وأرقام عربية واضحة. تصميم عريق يجمع بين الأناقة والعملية. مثالية للرجل الذي يقدر الكلاسيكية والفخامة.",
        specs: ["حزام جلدي مضفر مزدوج", "ميناء أبيض كلاسيكي", "كرونوغراف دقيق", "أرقام عربية واضحة", "تصميم كلاسيكي أنيق"],
        isNew: true
    }
];

// Cart State
// ... (rest of the file)
let cart = [];
var currentUser = window.currentUser || JSON.parse(localStorage.getItem('currentUser')) || null;
let users = JSON.parse(localStorage.getItem('users')) || [];

// DOM Elements & Initialization
document.addEventListener('DOMContentLoaded', () => {
    try {
        const productGrid = document.getElementById('product-grid');
        const cartSidebar = document.getElementById('cart-sidebar');
        const cartBtn = document.getElementById('cart-btn');
        const closeCart = document.getElementById('close-cart');
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotalAmount = document.getElementById('cart-total-amount');
        const cartCount = document.getElementById('cart-count');
        const nav = document.getElementById('main-nav');
        const checkoutModal = document.getElementById('checkout-modal');
        const checkoutBtn = document.getElementById('checkout-trigger');
        const closeModalBtn = document.querySelector('.close-modal');
        const checkoutForm = document.getElementById('checkout-form');

        // Product Modal Elements
        const productModal = document.getElementById('product-details-modal');
        const closeProductModal = document.querySelector('.close-product-modal');
        const modalAddToCartBtn = document.getElementById('modal-add-to-cart');

        // Mobile Menu Elements
        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');
        const navLinksItems = document.querySelectorAll('.nav-links li');

        // Display Products
        if (productGrid) {
            displayProducts(products, productGrid);
        }

        // Setup Event Listeners
        setupEventListeners({
            cartBtn,
            cartSidebar,
            closeCart,
            nav,
            checkoutBtn,
            checkoutModal,
            closeModalBtn,
            checkoutForm,
            productGrid, // Passed for delegation
            cartItemsContainer,
            productModal,
            closeProductModal,
            productModal,
            closeProductModal,
            modalAddToCartBtn,
            hamburger,
            navLinks,
            navLinksItems
        });

        // Initialize Auth UI
        updateAuthUI();

    } catch (error) {
        console.error("Initialization Error:", error);
    }
});

// Functions
function displayProducts(productsToDisplay, gridElement) {
    gridElement.innerHTML = productsToDisplay.map(product => {
        // Calculate Discount
        const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

        return `
    <div class="product-card fade-in" data-category="${product.category}">
            <div class="product-img-wrapper" onclick="openProductModal(${product.id})">
                ${product.isNew ? '<span class="discount-badge" style="background: var(--accent); left: auto; right: 15px;">جديد</span>' : ''}
                ${discount > 0 ? `<span class="discount-badge">تخفيض ${discount}%</span>` : ''}
                <img src="${product.images ? product.images[0] : product.image}" alt="${product.name}" style="cursor: pointer;" loading="lazy">
                <button class="quick-add" data-id="${product.id}" onclick="event.stopPropagation()">إضافة للسلة</button>
            </div>
            <div class="product-info" onclick="openProductModal(${product.id})" style="cursor: pointer;">
                <h3>${product.name}</h3>
                <div class="price-container">
                    ${product.originalPrice ? `<span class="old-price">${product.originalPrice.toFixed(0)} درهم</span>` : ''}
                    <p class="product-price">${product.price.toFixed(0)} درهم</p>
                </div>
            </div>
        </div>
    `}).join('');

    // Fade-in logic
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.product-card.fade-in').forEach(el => observer.observe(el));
}

function openProductModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const modal = document.getElementById('product-details-modal');
    if (!modal) return;

    // Handle images array or single image
    const images = product.images || [product.image];
    let currentImageIndex = 0;

    // Create gallery HTML
    const galleryContainer = document.querySelector('.product-modal-image');
    if (galleryContainer) {
        galleryContainer.innerHTML = `
            <div class="gallery-main">
                <img id="modal-img" src="${images[0]}" alt="${product.name}">
                ${images.length > 1 ? `
                    <button class="gallery-nav gallery-prev" onclick="changeGalleryImage(-1)">❮</button>
                    <button class="gallery-nav gallery-next" onclick="changeGalleryImage(1)">❯</button>
                ` : ''}
            </div>
            ${images.length > 1 ? `
                <div class="gallery-thumbs">
                    ${images.map((img, i) => `
                        <img src="${img}" alt="${product.name} ${i + 1}" 
                             class="thumb ${i === 0 ? 'active' : ''}" 
                             onclick="setGalleryImage(${i})">
                    `).join('')}
                </div>
            ` : ''}
        `;
    }

    // Store images in window for gallery navigation
    window.currentProductImages = images;
    window.currentImageIndex = 0;

    document.getElementById('modal-category').textContent = product.category;
    document.getElementById('modal-title').textContent = product.name;
    document.getElementById('modal-price').textContent = `${product.price.toFixed(0)} درهم`;
    document.getElementById('modal-desc').textContent = product.description || "No description available.";

    // Specs
    const specsList = document.getElementById('modal-specs');
    if (specsList) {
        specsList.innerHTML = product.specs ? product.specs.map(spec => `<li>${spec}</li>`).join('') : '';
    }

    // Set Add to Cart Button ID
    const addBtn = document.getElementById('modal-add-to-cart');
    if (addBtn) {
        addBtn.onclick = () => {
            addToCart(product.id, document.getElementById('cart-sidebar'));
            modal.classList.remove('open');
        };
    }

    // Zoom Logic
    const galleryMain = modal.querySelector('.gallery-main');
    const mainImg = galleryMain.querySelector('img');

    if (galleryMain && mainImg) {
        galleryMain.onmousemove = function (e) {
            const rect = galleryMain.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate percentage position
            const xPercent = (x / rect.width) * 100;
            const yPercent = (y / rect.height) * 100;

            // Pan zoom
            mainImg.style.transformOrigin = `${xPercent}% ${yPercent}%`;
            mainImg.style.transform = "scale(2.5)";
        };

        galleryMain.onmouseleave = function () {
            mainImg.style.transform = "scale(1)";
            mainImg.style.transformOrigin = "center center";
        };
    }

    modal.classList.add('open');
    document.body.classList.add('modal-open');
}

// Gallery navigation functions
function changeGalleryImage(direction) {
    const images = window.currentProductImages;
    if (!images || images.length <= 1) return;

    window.currentImageIndex = (window.currentImageIndex + direction + images.length) % images.length;
    setGalleryImage(window.currentImageIndex);
}

function setGalleryImage(index) {
    const images = window.currentProductImages;
    if (!images) return;

    window.currentImageIndex = index;
    const mainImg = document.getElementById('modal-img');
    if (mainImg) mainImg.src = images[index];

    // Update thumbnails
    document.querySelectorAll('.gallery-thumbs .thumb').forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
    });
}

function setupEventListeners(elements) {
    const {
        cartBtn, cartSidebar, closeCart, nav,
        checkoutBtn, checkoutModal, closeModalBtn, checkoutForm,
        productGrid, cartItemsContainer,
        productModal, closeProductModal,
        hamburger, navLinks, navLinksItems
    } = elements;

    // Mobile Menu Toggle
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            // Toggle Nav
            navLinks.classList.toggle('active');

            // Burger Animation
            hamburger.classList.toggle('toggle');

            // Animate Links
            if (navLinksItems) {
                navLinksItems.forEach((link, index) => {
                    if (link.style.animation) {
                        link.style.animation = '';
                    } else {
                        link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3} s`;
                    }
                });
            }
        });

        // Close menu when link is clicked
        if (navLinksItems) {
            navLinksItems.forEach(link => {
                link.addEventListener('click', () => {
                    navLinks.classList.remove('active');
                    hamburger.classList.remove('toggle');

                    navLinksItems.forEach(item => {
                        item.style.animation = '';
                    });
                });
            });
        }
    }

    // Logo Animation on Click (Removed in favor of CSS Hover)
    // Navbar Scroll
    if (nav) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) nav.classList.add('scrolled');
            else nav.classList.remove('scrolled');
        });
    }

    // Toggle Cart
    if (cartBtn && cartSidebar) {
        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            cartSidebar.classList.add('open');
        });
    }

    if (closeCart && cartSidebar) {
        closeCart.addEventListener('click', () => {
            cartSidebar.classList.remove('open');
            if (!document.querySelector('.modal.open')) {
                document.body.classList.remove('modal-open');
            }
        });
    }

    // Close Cart on Outside Click
    window.addEventListener('click', (e) => {
        if (cartSidebar && cartSidebar.classList.contains('open') &&
            !cartSidebar.contains(e.target) && !cartBtn.contains(e.target)) {
            cartSidebar.classList.remove('open');
            if (!document.querySelector('.modal.open')) {
                document.body.classList.remove('modal-open');
            }
        }
    });

    // Add to Cart (Event Delegation for Main Grid)
    if (productGrid) {
        productGrid.addEventListener('click', (e) => {
            if (e.target.classList.contains('quick-add')) {
                const id = parseInt(e.target.getAttribute('data-id'));
                addToCart(id, cartSidebar);
            }
        });
    }

    // Product Modal Closing
    if (closeProductModal && productModal) {
        closeProductModal.addEventListener('click', () => {
            productModal.classList.remove('open');
            document.body.classList.remove('modal-open');
        });
    }

    // Close Modal on Outside Click
    window.addEventListener('click', (e) => {
        if (productModal && e.target === productModal) {
            productModal.classList.remove('open');
            document.body.classList.remove('modal-open');
        }
    });

    // Remove from Cart (Event Delegation)
    if (cartItemsContainer) {
        cartItemsContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('remove-item')) {
                const id = parseInt(e.target.getAttribute('data-id'));
                removeFromCart(id);
            }
        });
    }

    // Filter Products
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (filterBtns.length > 0 && productGrid) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filter = e.target.getAttribute('data-filter');
                filterBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');

                if (filter === 'all') displayProducts(products, productGrid);
                else displayProducts(products.filter(p => p.category === filter), productGrid);
            });
        });
    }

    // Checkout Logic
    if (checkoutBtn && checkoutModal) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert("سلة التسوق فارغة. أضف بعض المنتجات أولاً!");
                return;
            }
            checkoutModal.classList.add('open');
            cartSidebar.classList.remove('open');
            document.body.classList.add('modal-open');
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            checkoutModal.classList.remove('open');
            document.body.classList.remove('modal-open');
        });
    }

    // Close Modal on Outside Click
    window.addEventListener('click', (e) => {
        if (e.target === checkoutModal) {
            checkoutModal.classList.remove('open');
            document.body.classList.remove('modal-open');
        }
    });

    if (checkoutForm) {
        checkoutForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Double check validity (though browser should handle it)
            if (!checkoutForm.checkValidity()) {
                checkoutForm.reportValidity();
                return;
            }

            const btn = checkoutForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;

            // Populate Hidden Input with Cart Details
            const cartDetailsInput = document.getElementById('cart-details-input');
            const cartSummary = cart.map(item => `${item.name} (x${item.quantity}) - ${(item.price * item.quantity).toFixed(0)} درهم`).join('\n');
            const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
            const finalSummary = `Order Items: \n${cartSummary} \n\nTotal Amount: ${total.toFixed(0)} درهم`;

            if (cartDetailsInput) {
                cartDetailsInput.value = finalSummary;
            }

            btn.textContent = "جاري المعالجة...";
            btn.disabled = true;

            const formData = new FormData(checkoutForm);

            try {
                const response = await fetch(checkoutForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    alert("شكراً لك! تم استلام طلبك بنجاح وسيتم التواصل معك قريباً.");

                    // Save Order if User is Logged In
                    if (currentUser) {
                        const newOrder = {
                            id: Date.now(),
                            date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
                            items: [...cart],
                            total: total
                        };
                        currentUser.orders = currentUser.orders || [];
                        currentUser.orders.push(newOrder);

                        // Update LocalStorage
                        localStorage.setItem('currentUser', JSON.stringify(currentUser));
                        const userIndex = users.findIndex(u => u.email === currentUser.email);
                        if (userIndex > -1) {
                            users[userIndex] = currentUser;
                            localStorage.setItem('users', JSON.stringify(users));
                        }
                    }

                    cart = [];
                    updateCartUI();
                    checkoutModal.classList.remove('open');
                    document.body.classList.remove('modal-open');
                    checkoutForm.reset();
                } else {
                    alert("عذراً، حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.");
                }
            } catch (error) {
                console.error("Submission Error:", error);
                alert("عذراً، حدث خطأ في الاتصال.");
            } finally {
                btn.textContent = originalText;
                btn.disabled = false;
            }
        });
    }
}

function addToCart(productId, cartSidebar) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);

    if (!product) {
        console.error("Product not found:", productId);
        return;
    }

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    if (cartSidebar) cartSidebar.classList.add('open');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalAmount = document.getElementById('cart-total-amount');
    const cartCount = document.getElementById('cart-count');
    const checkoutTotal = document.getElementById('checkout-total');

    // Update count
    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    if (cartCount) cartCount.textContent = totalCount;

    // Update items list
    if (cartItemsContainer) {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-msg">سلة التسوق فارغة.</p>';
        } else {
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item" dir="rtl">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p dir="ltr">${item.quantity} x ${(item.price || 0).toFixed(0)} درهم</p>
                    </div>
                    <button class="remove-item" data-id="${item.id}">&times;</button>
                </div>
            `).join('');
        }
    }

    // Update total
    const totalAmount = cart.reduce((acc, item) => acc + ((item.price || 0) * item.quantity), 0);
    if (cartTotalAmount) cartTotalAmount.textContent = `${totalAmount.toFixed(0)} درهم`;
    if (checkoutTotal) checkoutTotal.textContent = `المجموع: ${totalAmount.toFixed(0)} درهم`;
}

// --- Auth Functions ---

function updateAuthUI() {
    const loginBtn = document.getElementById('login-btn');
    if (!loginBtn) return;

    if (currentUser) {
        loginBtn.classList.add('logged-in');
        loginBtn.title = `مرحباً ${currentUser.name}`;
    } else {
        loginBtn.classList.remove('logged-in');
        loginBtn.title = "تسجيل الدخول / حسابي";
    }
}

// Auth Event Listeners are handled here as they need access to auth/order modals
document.addEventListener('DOMContentLoaded', () => {
    const authModal = document.getElementById('auth-modal');
    const ordersModal = document.getElementById('orders-modal');
    const loginBtn = document.getElementById('login-btn');

    // Toggle Auth/Orders Modal
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            if (currentUser) {
                showOrdersModal();
            } else {
                authModal.classList.add('open');
                document.body.classList.add('modal-open');
            }
        });
    }

    // Close Modals
    document.querySelectorAll('.close-auth-modal, .close-orders-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            authModal.classList.remove('open');
            ordersModal.classList.remove('open');
            document.body.classList.remove('modal-open');
        });
    });

    // Switch Tabs
    const tabs = document.querySelectorAll('.auth-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
            const formId = tab.dataset.tab === 'login' ? 'login-form' : 'register-form';
            document.getElementById(formId).classList.add('active');
        });
    });

    // Login Logic
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            const btn = loginForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;

            btn.disabled = true;
            btn.textContent = "جاري التحقق...";

            signInWithEmail(email, password)
                .then((user) => {
                    authModal.classList.remove('open');
                    document.body.classList.remove('modal-open');
                    loginForm.reset();
                    alert(`مرحباً بك مجدداً، ${user.displayName || user.email.split('@')[0]}`);
                })
                .catch(error => {
                    console.error("Login Error:", error);
                    alert("خطأ في تسجيل الدخول: " + (error.message || "تأكد من البيانات"));
                })
                .finally(() => {
                    btn.disabled = false;
                    btn.textContent = originalText;
                });
        });
    }

    // Register Logic
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('reg-name').value;
            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-password').value;
            const btn = registerForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;

            btn.disabled = true;
            btn.textContent = "جاري إنشاء الحساب...";

            signUpWithEmail(email, password, name)
                .then(() => {
                    authModal.classList.remove('open');
                    document.body.classList.remove('modal-open');
                    registerForm.reset();
                    alert("تم إنشاء الحساب بنجاح!");
                })
                .catch(error => {
                    console.error("Registration Error:", error);
                    alert("خطأ في إنشاء الحساب: " + (error.message || "يرجى المحاولة مرة أخرى"));
                })
                .finally(() => {
                    btn.disabled = false;
                    btn.textContent = originalText;
                });
        });
    }

    // Logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            firebaseSignOut();
        });
    }
});

function showOrdersModal() {
    const ordersModal = document.getElementById('orders-modal');
    const ordersList = document.getElementById('orders-list');

    if (!ordersList) return;

    if (!currentUser.orders || currentUser.orders.length === 0) {
        ordersList.innerHTML = '<p class="empty-msg">لا توجد طلبات سابقة.</p>';
    } else {
        ordersList.innerHTML = currentUser.orders.slice().reverse().map(order => {
            const productNames = order.items.map(item => `<div class="order-product-name">• ${item.name} <span class="qty">(x${item.quantity})</span></div>`).join('');

            // Convert date to DD/MM/YYYY format
            let displayDate = order.date;
            try {
                const dateObj = new Date(order.id);
                const day = String(dateObj.getDate()).padStart(2, '0');
                const month = String(dateObj.getMonth() + 1).padStart(2, '0');
                const year = dateObj.getFullYear();
                displayDate = `${day}/${month}/${year}`;
            } catch (e) {
                displayDate = order.date;
            }

            return `
            <div class="order-item">
                <div class="order-header">
                    <span class="order-date">${displayDate}</span>
                    <span class="order-total">${order.total.toFixed(0)} درهم</span>
                </div>
                <div class="order-products">
                    ${productNames}
                </div>
                <div class="order-status badge-success">تم الاستلام</div>
            </div>
        `}).join('');
    }

    ordersModal.classList.add('open');
    document.body.classList.add('modal-open');
}


function filterProducts(category) {
    const filters = document.querySelectorAll('.filter-btn');
    const targetBtn = Array.from(filters).find(btn => btn.getAttribute('data-filter') === category);

    if (targetBtn) {
        targetBtn.click();

        // Scroll to shop
        document.getElementById('product-grid').scrollIntoView({ behavior: 'smooth' });
    }
}

// Form Validation
function validateCheckoutForm() {
    const form = document.getElementById('checkout-form');
    if (!form) return;

    const fields = [
        { id: 'checkout-name', errorId: 'name-error', minLen: 3, msg: 'الاسم يجب أن يحتوي على 3 أحرف على الأقل' },
        { id: 'checkout-phone', errorId: 'phone-error', pattern: /^0[5-7][0-9]{8}$/, msg: 'رقم الهاتف يجب أن يبدأ بـ 06/07/05 ويتكون من 10 أرقام' },
        { id: 'checkout-city', errorId: 'city-error', minLen: 2, msg: 'الرجاء إدخال اسم المدينة' },
        { id: 'checkout-address', errorId: 'address-error', minLen: 10, msg: 'الرجاء إدخال العنوان بالتفصيل (10 أحرف على الأقل)' }
    ];

    fields.forEach(field => {
        const input = document.getElementById(field.id);
        const error = document.getElementById(field.errorId);
        if (!input || !error) return;

        input.addEventListener('blur', () => {
            let valid = true;
            if (field.pattern) valid = field.pattern.test(input.value);
            else if (field.minLen) valid = input.value.length >= field.minLen;

            input.classList.toggle('error', !valid);
            input.classList.toggle('valid', valid && input.value.length > 0);
            error.textContent = valid ? '' : field.msg;
        });

        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                let valid = true;
                if (field.pattern) valid = field.pattern.test(input.value);
                else if (field.minLen) valid = input.value.length >= field.minLen;
                if (valid) {
                    input.classList.remove('error');
                    input.classList.add('valid');
                    error.textContent = '';
                }
            }
        });
    });

    form.addEventListener('submit', (e) => {
        let hasError = false;
        fields.forEach(field => {
            const input = document.getElementById(field.id);
            const error = document.getElementById(field.errorId);
            let valid = true;
            if (field.pattern) valid = field.pattern.test(input.value);
            else if (field.minLen) valid = input.value.length >= field.minLen;
            if (!valid) {
                input.classList.add('error');
                error.textContent = field.msg;
                hasError = true;
            }
        });
        if (hasError) {
            e.preventDefault();
            e.stopImmediatePropagation();
        }
    });
}

document.addEventListener('DOMContentLoaded', validateCheckoutForm);
