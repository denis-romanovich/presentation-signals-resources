import { createSignal, createEffect } from "./framework.ts"

function App() {
  const [count, setCount] = createSignal(0);
  setInterval(() => setCount(count() + 1), 1000);
  
  const el = document.createElement("div");
  createEffect(() => {
    el.textContent = String(count());
  });
  return el;
}

document.getElementById("app")!.append(App());