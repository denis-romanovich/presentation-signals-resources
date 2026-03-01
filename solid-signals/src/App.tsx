// SolidApp.tsx
import { createSignal, For } from 'solid-js';

interface Product {
  id: number;
  name: string;
  price: number;
}

// Компонент товара
function Product(props: { product: Product; onAdd: (product: Product) => void }) {
  console.log(`⚡ Инициализация товара: ${props.product.name}`);
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '5px' }}>
      <span>{props.product.name} - {props.product.price}₽ </span>
      <button onClick={() => props.onAdd(props.product)}>Добавить</button>
    </div>
  );
}

// Компонент иконки корзины
function CartIcon(props: { count: number }) {
  console.log('⚡ Инициализация иконки');
  return <div>🛍️ Корзина: {props.count}</div>;
}

export default function SolidApp() {
  const [cartCount, setCartCount] = createSignal(0);
  const products: Product[] = [
    { id: 1, name: 'Ноутбук', price: 50000 },
    { id: 2, name: 'Мышь', price: 1500 }
  ];

  console.log('⚡ Инициализация родителя');

  const addToCart = (product: Product) => {
    console.log(`✅ Добавлен: ${product.name}`);
    setCartCount(prev => prev + 1);
  };

  return (
    <div>
      <h2>Solid (рендер только 1 раз)</h2>
      <CartIcon count={cartCount()} />
      
      <For each={products}>
        {(product) => (
          <Product 
            product={product} 
            onAdd={addToCart}
          />
        )}
      </For>
    </div>
  );
}