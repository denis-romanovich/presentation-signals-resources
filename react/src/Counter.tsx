interface CounterProps {
  count: number;
  setCount: React.Dispatch<React.SetStateAction<number>>;
}

const Counter = ({ count, setCount }: CounterProps) => {
  console.log('🔥 Counter ререндер!');
  
  return (
    <div>
      <h2>Счетчик: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Увеличить
      </button>
    </div>
  );
};

export default Counter
