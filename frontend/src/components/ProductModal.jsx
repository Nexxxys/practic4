import React, { useState, useEffect } from 'react';

export default function ProductModal({ open, mode, initialProduct, onClose, onSubmit }) {
    const [form, setForm] = useState({
        name: '', category: '', description: '', price: '', stock: '', seller: '', rating: '', orders: ''
    });

    useEffect(() => {
        if (initialProduct) {
            setForm(initialProduct);
        } else {
            setForm({ name: '', category: '', description: '', price: '', stock: '', seller: '', rating: '', orders: '' });
        }
    }, [initialProduct]);

    if (!open) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(form);
    };

    return (
        <div className="modal">
            <h2>{mode === 'edit' ? 'Редактировать' : 'Добавить'} товар</h2>
            <form onSubmit={handleSubmit}>
                <input placeholder="Название" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                <input placeholder="Категория" value={form.category} onChange={e => setForm({...form, category: e.target.value})} />
                <textarea placeholder="Описание" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
                <input placeholder="Цена" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
                <input placeholder="Количество" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} />
                <input placeholder="Продавец" value={form.seller} onChange={e => setForm({...form, seller: e.target.value})} />
                <input placeholder="Рейтинг" value={form.rating} onChange={e => setForm({...form, rating: e.target.value})} />
                <input placeholder="Заказы" value={form.orders} onChange={e => setForm({...form, orders: e.target.value})} />
                <button type="submit">Сохранить</button>
                <button type="button" onClick={onClose}>Отмена</button>
            </form>
        </div>
    );
}