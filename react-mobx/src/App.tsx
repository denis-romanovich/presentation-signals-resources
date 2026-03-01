import { observer } from 'mobx-react-lite';
import { cartStore } from './store/CartStore.ts';
import './App.css';

interface Product {
  id: number;
  name: string;
  price: number;
}

// Отдельный компонент корзины с observer
const Cart = observer(() => {
  console.log('🛒 Cart компонент - ререндер (только он!)');
  return (
    <div className="cart">
      <span className="cart-icon">🛒</span>
      <span className="cart-count">{cartStore.count}</span>
      <span className="cart-label">товаров</span>
    </div>
  );
});

// Обычный компонент товара (без observer)
function Product({ product, onAdd }: { product: Product; onAdd: (product: Product) => void }) {
  console.log(`📦 ${product.name} - ререндер`);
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

// Родительский компонент (observer не обязателен, но для демонстрации)
const App = observer(() => {
  const products = [
    { id: 1, name: 'Ноутбук', price: 50000 },
    { id: 2, name: 'Мышь', price: 1500 }
  ];

  console.log('🔄 App родитель - ререндер?');

  const addToCart = (product: Product) => {
    console.log(`✅ Добавлен: ${product.name}`);
    cartStore.addToCart();
  };

  return (
    <div className="app mobx">
      <h1>⚛️ React + MobX</h1>
      
      <Cart />

      <div className="products">
        <h3>Товары:</h3>
        {products.map(p => (
          <Product 
            key={p.id} 
            product={p} 
            onAdd={addToCart}
          />
        ))}
      </div>

      <div className="hint">
        <p>📢 Открой консоль (F12)</p>
        <p className="hint-text">Обновляется только Cart! Родитель и товары НЕ ререндерятся</p>
      </div>
    </div>
  );
});

export default App;