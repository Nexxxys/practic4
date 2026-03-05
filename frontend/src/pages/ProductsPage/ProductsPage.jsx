import React, { useState, useEffect } from 'react';
import './ProductsPage.scss';
import ProductsList from '../../components/ProductsList';
import ProductModal from '../../components/ProductModal';
import { api } from '../../api';

export default function ProductsPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('create');
    const [editingProduct, setEditingProduct] = useState(null);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            const data = await api.getProducts();
            setProducts(data);
        } catch (err) {
            alert('Ошибка загрузки');
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = () => {
        setModalMode('create');
        setEditingProduct(null);
        setModalOpen(true);
    };

    const handleEdit = (product) => {
        setModalMode('edit');
        setEditingProduct(product);
        setModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Удалить?')) return;
        await api.deleteProduct(id);
        loadProducts();
    };

    const handleSubmit = async (productData) => {
        if (modalMode === 'create') {
            await api.createProduct(productData);
        } else {
            await api.updateProduct(editingProduct.id, productData);
        }
        loadProducts();
        setModalOpen(false);
    };

    return (
        <div className="page">
            <header>
                <h1>Маркетплейс</h1>
                <button onClick={handleCreate}>➕ Добавить товар</button>
            </header>
            {loading ? <p>Загрузка...</p> : <ProductsList products={products} onEdit={handleEdit} onDelete={handleDelete} />}
            <ProductModal open={modalOpen} mode={modalMode} initialProduct={editingProduct} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} />
        </div>
    );
}