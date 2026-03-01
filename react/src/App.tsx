import { useState } from 'react';
import './App.css';

interface Product {
  id: number;
  name: string;
  price: number;
}

function Product({ product, onAdd }: { product: Product; onAdd: (product: Product) => void }) {
  console.log(`🔥 ${product.name} - ререндер`);
  return (
    <div className="product-item">
      <div>
        <span className="product-name">{product.name}</span>
        <span className="product-price">{product.price} ₽</span>
      </div>
      <button className="button" onClick={() => onAdd(product)}>Добавить</button>
    </div>
  );
}

// Отдельный компонент корзины
function Cart({ count }: { count: number }) {
  console.log('🛒 Cart компонент - ререндер');
  return (
    <div className="cart">
      <span className="cart-icon">🛒</span>
      <span className="cart-count">{count}</span>
      <span className="cart-label">товаров</span>
    </div>
  );
}

export default function App() {
  const [count, setCount] = useState(0);
  const products = [
    { id: 1, name: 'Ноутбук', price: 50000 },
    { id: 2, name: 'Мышь', price: 1500 }
  ];

  console.log('🔄 React: родитель ререндер');

  return (
    <div className="app react">
      <h1>⚛️ React Example</h1>
      
      <Cart count={count} />

      <div className="products">
        <h3>Товары:</h3>
        {products.map(p => (
          <Product 
            key={p.id} 
            product={p} 
            onAdd={() => setCount(c => c + 1)}
          />
        ))}
      </div>

      <div className="hint">
        <p>📢 Открой консоль (F12)</p>
        <p className="hint-text">При каждом клике ВСЁ ререндерится!</p>
      </div>
    </div>
  );
}