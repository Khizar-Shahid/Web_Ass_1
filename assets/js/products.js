// Products Logic
let productsList = JSON.parse(localStorage.getItem('products'));

if (!productsList) {
    // Seed some mock data
    productsList = [
        { name: 'Wireless Headphones', price: 199.99, qty: 45, status: 'In Stock', image: 'https://via.placeholder.com/40' },
        { name: 'Smartphone Pro Max', price: 1099.00, qty: 12, status: 'In Stock', image: 'https://via.placeholder.com/40' },
        { name: 'Gaming Keyboard', price: 149.50, qty: 0, status: 'Out of Stock', image: 'https://via.placeholder.com/40' }
    ];
    localStorage.setItem('products', JSON.stringify(productsList));
}

function renderProducts() {
    const tbody = document.getElementById('products-table-body');
    const filterText = document.getElementById('search-product').value.toLowerCase();
    const sortVal = document.getElementById('sort-product').value;
    
    tbody.innerHTML = '';
    
    // Filter and Sort
    let filtered = productsList.filter(p => p.name.toLowerCase().includes(filterText));
    
    if (sortVal === 'name') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortVal === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    }
    
    filtered.forEach((product) => {
        // Find original index for editing
        const originalIndex = productsList.findIndex(p => p === product);
        const tr = document.createElement('tr');
        
        const statusClass = product.status === 'In Stock' ? 'badge-success' : 'badge-danger';
        const imgUrl = product.image || 'https://via.placeholder.com/40';

        tr.innerHTML = `
            <td><img src="${imgUrl}" alt="${product.name}" style="width: 40px; height: 40px; border-radius: 8px; object-fit: cover;"></td>
            <td>${product.name}</td>
            <td>$${parseFloat(product.price).toFixed(2)}</td>
            <td>${product.qty}</td>
            <td><span class="badge ${statusClass}">${product.status}</span></td>
            <td>
                <button class="btn btn-primary" style="padding: 0.25rem 0.5rem; margin-right: 0.5rem;" onclick="editProduct(${originalIndex})"><i class="fas fa-edit"></i></button>
                <button class="btn btn-danger" style="padding: 0.25rem 0.5rem;" onclick="deleteProduct(${originalIndex})"><i class="fas fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function openProductModal(editIndex = -1) {
    const modal = document.getElementById('productModal');
    const form = document.getElementById('product-form');
    form.reset();
    
    if (editIndex > -1) {
        document.getElementById('modal-title').textContent = 'Edit Product';
        const product = productsList[editIndex];
        document.getElementById('product-index').value = editIndex;
        document.getElementById('p-name').value = product.name;
        document.getElementById('p-price').value = product.price;
        document.getElementById('p-qty').value = product.qty;
        document.getElementById('p-status').value = product.status;
        document.getElementById('p-image').value = product.image || '';
    } else {
        document.getElementById('modal-title').textContent = 'Add Product';
        document.getElementById('product-index').value = '';
    }
    
    modal.classList.add('show');
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('show');
}

function editProduct(index) {
    openProductModal(index);
}

function deleteProduct(index) {
    if (confirm('Are you sure you want to delete this product?')) {
        productsList.splice(index, 1);
        localStorage.setItem('products', JSON.stringify(productsList));
        renderProducts();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();

    document.getElementById('search-product').addEventListener('input', renderProducts);
    document.getElementById('sort-product').addEventListener('change', renderProducts);

    document.getElementById('product-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const index = document.getElementById('product-index').value;
        const name = document.getElementById('p-name').value;
        const price = parseFloat(document.getElementById('p-price').value);
        const qty = parseInt(document.getElementById('p-qty').value);
        const status = document.getElementById('p-status').value;
        const image = document.getElementById('p-image').value;
        
        const productData = { name, price, qty, status, image };

        if (index === '') {
            productsList.push(productData);
        } else {
            productsList[index] = productData;
        }

        localStorage.setItem('products', JSON.stringify(productsList));
        closeProductModal();
        renderProducts();
    });
});
