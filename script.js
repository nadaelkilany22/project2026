// Get page elements
const form = document.getElementById('itemForm');
const itemsContainer = document.getElementById('itemsContainer');

// Load saved items when page opens
document.addEventListener('DOMContentLoaded', loadItems);

// When form is submitted
form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get data from fields
    const title = document.getElementById('title').value;
    const location = document.getElementById('location').value;
    const image = document.getElementById('image').value || 'https://via.placeholder.com/300x200?text=No+Image';
    const price = document.getElementById('price').value;
    const description = document.getElementById('description').value;

    // Create item object
    const item = {
        id: Date.now(),
        title,
        location,
        image,
        price,
        description
    };

    // Save item to LocalStorage
    saveItem(item);

    // Add item to page
    addItemToDOM(item);

    // Clear fields
    form.reset();
});

// Save item function
function saveItem(item) {
    let items = getItemsFromStorage();
    items.push(item);
    localStorage.setItem('freegive_items', JSON.stringify(items));
}

// Get saved items function
function getItemsFromStorage() {
    let items;
    if (localStorage.getItem('freegive_items') === null) {
        items = [];
    } else {
        items = JSON.parse(localStorage.getItem('freegive_items'));
    }
    return items;
}

// Display items on page function
function loadItems() {
    let items = getItemsFromStorage();

    // Always ensure we have updated samples
    const samples = getSampleItems();
    if (items.length < samples.length) {
        // Add missing samples
        items = items.concat(samples.slice(items.length));
        localStorage.setItem('freegive_items', JSON.stringify(items));
    } else if (items.length === samples.length) {
        // Check if samples need updating (compare first sample price)
        if (items[0] && items[0].price !== "Free") {
            items = samples;
            localStorage.setItem('freegive_items', JSON.stringify(items));
        }
    }

    items.forEach(item => addItemToDOM(item));
}

// Create sample items function
function getSampleItems() {
    return [
        {
            id: 1,
            title: "Computer Screen",
            location: "Cairo",
            image: "images/computer screen.webp",
            description: "Computer monitor in good working condition.",
            price: "Free"
        },
        {
            id: 2,
            title: "Laptop",
            location: "Alexandria",
            image: "images/laps.webp",
            description: "Laptop computer available for donation.",
            price: "Free"
        },
        {
            id: 3,
            title: "Novels Collection",
            location: "Giza",
            image: "images/novels.webp",
            description: "Collection of interesting novels and books.",
            price: "Free"
        },
        {
            id: 4,
            title: "Programming Book",
            location: "Shubra El-Kheima",
            image: "images/programming book.webp",
            description: "Programming textbook for learning coding.",
            price: "Free"
        },
        {
            id: 5,
            title: "Silver Sofa",
            location: "Port Said",
            image: "images/SELVER SOFA.webp",
            description: "Comfortable silver-colored sofa.",
            price: "Free"
        },
        {
            id: 6,
            title: "Children's Story Book",
            location: "Suez",
            image: "images/sotry for kids.webp",
            description: "Story book suitable for children.",
            price: "Free"
        },
        {
            id: 7,
            title: "White Sofa",
            location: "Luxor",
            image: "images/WHITE SOFA.webp",
            description: "Elegant white sofa in excellent condition.",
            price: "Free"
        }
    ];
}

function addItemToDOM(item) {
    const div = document.createElement('div');
    div.classList.add('item-card');

    div.innerHTML = `
        <div class="image-container">
            <img src="${item.image}" alt="${item.title}" class="item-image" data-title="${item.title}" data-description="${item.description}">
            <div class="price-tag">${item.price || 'Free'}</div>
        </div>
        <div class="item-info">
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <p class="location">📍 ${item.location}</p>
            <a href="https://wa.me/?text=Hello, I am interested in this product: ${item.title}" target="_blank" class="contact-btn">Contact via WhatsApp</a>
        </div>
    `;

    itemsContainer.prepend(div); // Add new one at the top
}

// Modal functionality
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const captionText = document.getElementById('caption');
    const closeBtn = document.getElementsByClassName('close')[0];

    // Add click event to all item images
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('item-image')) {
            modal.style.display = 'block';
            modalImg.src = e.target.src;
            const price = e.target.closest('.item-card').querySelector('.price-tag').textContent;
            captionText.innerHTML = `<h3>${e.target.dataset.title}</h3><p class="modal-price">${price}</p><p>${e.target.dataset.description}</p>`;
        }
    });

    // Close modal when clicking the close button
    closeBtn.onclick = function() {
        modal.style.display = 'none';
    }

    // Close modal when clicking outside the image
    modal.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    }

    // Close modal with ESC key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    });
});