type Observer = () => void;

let Observer: Observer | null = null;

export function createSignal<T>(value: T): [() => T, (v: T) => void] {
  const observers = new Set<Observer>();
  return [
    () => {
      if (Observer) observers.add(Observer);
      return value;
    },
    (v: T) => {
      value = v;
      for (let o of observers) {
        o();
      }
    },
  ];
}

export function createEffect(fn: () => void) {
  function compute() {
    try {
      Observer = compute;
      fn();
    } finally {
      Observer = null;
    }
  }
  return compute();
}
