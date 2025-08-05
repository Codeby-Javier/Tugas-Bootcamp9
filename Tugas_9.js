// Function to fetch and display products
function loadProducts() {
    fetch('Tugas_9.php?action=read')
        .then(response => response.json())
        .then(data => {
            const productList = document.getElementById('productList');
            productList.innerHTML = ''; // Clear existing data

            data.forEach(product => {
                const row = `
                    <tr>
                        <td>${product.id}</td>
                        <td>${product.name}</td>
                        <td>${product.price}</td>
                        <td>${product.description}</td>
                        <td>
                            <button class="btn btn-sm btn-warning edit-btn" data-id="${product.id}">Edit</button>
                            <button class="btn btn-sm btn-danger delete-btn" data-id="${product.id}">Delete</button>
                        </td>
                    </tr>
                `;
                productList.innerHTML += row;
            });
        })
        .catch(error => console.error('Error:', error));
}

// Event listener for create form submission
document.getElementById('createForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const price = document.getElementById('price').value;
    const description = document.getElementById('description').value;

    fetch('Tugas_9.php?action=create', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, price, description })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('Produk berhasil ditambahkan!');
            loadProducts(); // Reload product list
            document.getElementById('createForm').reset(); // Reset form
        } else {
            alert('Gagal menambahkan produk.');
        }
    })
    .catch(error => console.error('Error:', error));
});

// Event listener for edit button
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('edit-btn')) {
        const productId = event.target.dataset.id;
        fetch(`Tugas_9.php?action=get&id=${productId}`)
            .then(response => response.json())
            .then(product => {
                document.getElementById('editId').value = product.id;
                document.getElementById('editName').value = product.name;
                document.getElementById('editPrice').value = product.price;
                document.getElementById('editDescription').value = product.description;
                $('#editModal').modal('show'); // Show modal
            })
            .catch(error => console.error('Error:', error));
    }
});

// Event listener for edit form submission
document.getElementById('editForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const id = document.getElementById('editId').value;
    const name = document.getElementById('editName').value;
    const price = document.getElementById('editPrice').value;
    const description = document.getElementById('editDescription').value;

    fetch(`Tugas_9.php?action=update&id=${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, price, description })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('Produk berhasil diperbarui!');
            $('#editModal').modal('hide'); // Hide modal
            loadProducts(); // Reload product list
        } else {
            alert('Gagal memperbarui produk.');
        }
    })
    .catch(error => console.error('Error:', error));
});

// Event listener for delete button
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('delete-btn')) {
        const productId = event.target.dataset.id;
        if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
            fetch(`Tugas_9.php?action=delete&id=${productId}`, {
                method: 'DELETE'
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert('Produk berhasil dihapus!');
                    loadProducts(); // Reload product list
                } else {
                    alert('Gagal menghapus produk.');
                }
            })
            .catch(error => console.error('Error:', error));
        }
    }
});

// Load products on page load
loadProducts();