import React from 'react';

export default function ProductItem({ product, onEdit, onDelete }) {
    return (
        <div className="productRow">
            <div className="productHeader">
                <span className="productSeller">👤 {product.seller}</span>
                <span className="productRating">⭐ {product.rating}</span>
            </div>
            <h3>{product.name}</h3>
            <p className="productCategory">{product.category}</p>
            <p className="productDesc">{product.description}</p>
            <div className="productStats">
                <span className="productPrice">{product.price} ₽</span>
                <span>В наличии: {product.stock}</span>
                <span>Заказов: {product.orders}</span>
            </div>
            <div className="productActions">
                <button onClick={() => onEdit(product)}>✏️ Ред.</button>
                <button onClick={() => onDelete(product.id)}>🗑️ Уд.</button>
            </div>
        </div>
    );
}