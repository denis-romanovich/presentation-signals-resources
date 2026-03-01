const ExpensiveComponent = () => {
  console.log('💥 ExpensiveComponent ререндер!');
  
  return (
    <div style={{background: '#f0f0f0', padding: '20px'}}>
      <h3>Тяжелый компонент</h3>
      <p>Тоже ререндерится!</p>
    </div>
  );
};

export default ExpensiveComponent
