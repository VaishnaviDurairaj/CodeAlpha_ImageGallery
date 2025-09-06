document.addEventListener('DOMContentLoaded', function() {
    // Gallery data
    const galleryItems = [
        {
            id: 1,
            title: "Mountain Landscape",
            description: "Beautiful mountain view at sunrise",
            category: "nature",
            image: "https://picsum.photos/seed/mountain1/800/600.jpg",
            thumbnail: "https://picsum.photos/seed/mountain1/400/300.jpg"
        },
        {
            id: 2,
            title: "City Skyline",
            description: "Modern city skyline at night",
            category: "city",
            image: "https://picsum.photos/seed/city1/800/600.jpg",
            thumbnail: "https://picsum.photos/seed/city1/400/300.jpg"
        },
        {
            id: 3,
            title: "Forest Path",
            description: "Peaceful forest path in autumn",
            category: "nature",
            image: "https://picsum.photos/seed/forest1/800/600.jpg",
            thumbnail: "https://picsum.photos/seed/forest1/400/300.jpg"
        },
        {
            id: 4,
            title: "Beach Sunset",
            description: "Tropical beach at golden hour",
            category: "nature",
            image: "https://picsum.photos/seed/beach1/800/600.jpg",
            thumbnail: "https://picsum.photos/seed/beach1/400/300.jpg"
        },
        {
            id: 5,
            title: "Historic Building",
            description: "Ancient architecture in Europe",
            category: "city",
            image: "https://picsum.photos/seed/building1/800/600.jpg",
            thumbnail: "https://picsum.photos/seed/building1/400/300.jpg"
        },
        {
            id: 6,
            title: "Wildlife Portrait",
            description: "Majestic lion in the wild",
            category: "animals",
            image: "https://picsum.photos/seed/lion1/800/600.jpg",
            thumbnail: "https://picsum.photos/seed/lion1/400/300.jpg"
        },
        {
            id: 7,
            title: "Delicious Cuisine",
            description: "Gourmet dish with fresh ingredients",
            category: "food",
            image: "https://picsum.photos/seed/food1/800/600.jpg",
            thumbnail: "https://picsum.photos/seed/food1/400/300.jpg"
        },
        {
            id: 8,
            title: "Ocean Waves",
            description: "Powerful waves crashing on rocks",
            category: "nature",
            image: "https://picsum.photos/seed/ocean1/800/600.jpg",
            thumbnail: "https://picsum.photos/seed/ocean1/400/300.jpg"
        },
        {
            id: 9,
            title: "Urban Street",
            description: "Busy street in downtown area",
            category: "city",
            image: "https://picsum.photos/seed/street1/800/600.jpg",
            thumbnail: "https://picsum.photos/seed/street1/400/300.jpg"
        },
        {
            id: 10,
            title: "Colorful Birds",
            description: "Exotic birds in tropical paradise",
            category: "animals",
            image: "https://picsum.photos/seed/birds1/800/600.jpg",
            thumbnail: "https://picsum.photos/seed/birds1/400/300.jpg"
        },
        {
            id: 11,
            title: "Fresh Salad",
            description: "Healthy salad with vegetables",
            category: "food",
            image: "https://picsum.photos/seed/salad1/800/600.jpg",
            thumbnail: "https://picsum.photos/seed/salad1/400/300.jpg"
        },
        {
            id: 12,
            title: "Desert Dunes",
            description: "Sand dunes in the Sahara desert",
            category: "nature",
            image: "https://picsum.photos/seed/desert1/800/600.jpg",
            thumbnail: "https://picsum.photos/seed/desert1/400/300.jpg"
        }
    ];
    
    // DOM Elements
    const galleryGrid = document.querySelector('.gallery-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const closeLightbox = document.querySelector('.close-lightbox');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    let currentFilter = 'all';
    let currentImageIndex = 0;
    let filteredItems = [...galleryItems];
    
    // Initialize gallery
    function initGallery() {
        renderGalleryItems(galleryItems);
        setupEventListeners();
    }
    
    // Render gallery items
    function renderGalleryItems(items) {
        galleryGrid.innerHTML = '';
        
        items.forEach(item => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.dataset.id = item.id;
            galleryItem.dataset.category = item.category;
            
            galleryItem.innerHTML = `
                <img src="${item.thumbnail}" alt="${item.title}">
                <div class="gallery-item-info">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
                <div class="gallery-item-category">${item.category}</div>
            `;
            
            galleryItem.addEventListener('click', () => openLightbox(item.id));
            galleryGrid.appendChild(galleryItem);
        });
    }
    
    // Setup event listeners
    function setupEventListeners() {
        // Filter buttons
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Filter gallery
                currentFilter = btn.dataset.filter;
                filterGallery();
            });
        });
        
        // Lightbox controls
        closeLightbox.addEventListener('click', closeLightboxHandler);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightboxHandler();
        });
        
        prevBtn.addEventListener('click', showPrevImage);
        nextBtn.addEventListener('click', showNextImage);
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (lightbox.style.display === 'flex') {
                if (e.key === 'Escape') closeLightboxHandler();
                if (e.key === 'ArrowLeft') showPrevImage();
                if (e.key === 'ArrowRight') showNextImage();
            }
        });
    }
    
    // Filter gallery
    function filterGallery() {
        if (currentFilter === 'all') {
            filteredItems = [...galleryItems];
        } else {
            filteredItems = galleryItems.filter(item => item.category === currentFilter);
        }
        
        renderGalleryItems(filteredItems);
    }
    
    // Open lightbox
    function openLightbox(itemId) {
        const item = galleryItems.find(i => i.id === itemId);
        if (!item) return;
        
        currentImageIndex = filteredItems.findIndex(i => i.id === itemId);
        
        lightboxImg.src = item.image;
        lightboxTitle.textContent = item.title;
        lightboxDesc.textContent = item.description;
        
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
    
    // Close lightbox
    function closeLightboxHandler() {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    // Show previous image
    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + filteredItems.length) % filteredItems.length;
        const item = filteredItems[currentImageIndex];
        
        lightboxImg.src = item.image;
        lightboxTitle.textContent = item.title;
        lightboxDesc.textContent = item.description;
    }
    
    // Show next image
    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % filteredItems.length;
        const item = filteredItems[currentImageIndex];
        
        lightboxImg.src = item.image;
        lightboxTitle.textContent = item.title;
        lightboxDesc.textContent = item.description;
    }
    
    // Initialize gallery on page load
    initGallery();
});