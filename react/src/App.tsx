// ReactApp.tsx
import { useState } from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
}

// Компонент товара
function Product({ product, onAdd }: { product: Product; onAdd: (product: Product) => void }) {
  console.log(`🔥 Ререндер товара: ${product.name}`);
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '5px' }}>
      <span>{product.name} - {product.price}₽ </span>
      <button onClick={() => onAdd(product)}>Добавить</button>
    </div>
  );
}

// Компонент иконки корзины
function CartIcon({ count }: { count: number }) {
  console.log('🛒 Ререндер иконки');
  return <div>🛍️ Корзина: {count}</div>;
}

export default function ReactApp() {
  const [cartCount, setCartCount] = useState(0);
  const [products] = useState<Product[]>([
    { id: 1, name: 'Ноутбук', price: 50000 },
    { id: 2, name: 'Мышь', price: 1500 }
  ]);

  console.log('🔄 Ререндер ВСЕГО родителя');

  const addToCart = (product: Product) => {
    console.log(`✅ Добавлен: ${product.name}`);
    setCartCount(prev => prev + 1);
  };

  return (
    <div>
      <h2>React (родитель ререндерится)</h2>
      <CartIcon count={cartCount} />
      
      {products.map(product => (
        <Product 
          key={product.id} 
          product={product} 
          onAdd={addToCart}
        />
      ))}
    </div>
  );
}