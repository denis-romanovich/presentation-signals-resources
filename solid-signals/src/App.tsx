import { createSignal, For } from 'solid-js';
import './App.css';

interface Product {
  id: number;
  name: string;
  price: number;
}

function Product(props: { product: Product; onAdd: (product: Product) => void }) {
  console.log(`✨ ${props.product.name} - инициализация (1 раз)`);
  return (
    <div class="product-item">
      <div>
        <span class="product-name">{props.product.name}</span>
        <span class="product-price">{props.product.price} ₽</span>
      </div>
      <button class="button" onClick={() => props.onAdd(props.product)}>Добавить</button>
    </div>
  );
}

function Cart(props: { count: number }) {
  console.log('🛒 Cart компонент - инициализация (1 раз)');
  return (
    <div class="cart">
      <span class="cart-icon">🛒</span>
      <span class="cart-count">{props.count}</span>
      <span class="cart-label">товаров</span>
    </div>
  );
}

export default function App() {
  const [count, setCount] = createSignal(0);
  const products = [
    { id: 1, name: 'Ноутбук', price: 50000 },
    { id: 2, name: 'Мышь', price: 1500 }
  ];

  console.log('✨ Solid: инициализация (1 раз)');

  return (
    <div class="app solid">
      <h1>🔷 Solid Example</h1>
      
      <Cart count={count()} />

      <div class="products">
        <h3>Товары:</h3>
        <For each={products}>
          {(product) => (
            <Product 
              product={product} 
              onAdd={() => setCount(c => c + 1)}
            />
          )}
        </For>
      </div>

      <div class="hint">
        <p>📢 Открой консоль (F12)</p>
        <p class="hint-text">Компоненты живут вечно! Никаких ререндеров</p>
      </div>
    </div>
  );
}