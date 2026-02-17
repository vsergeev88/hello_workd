import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";

type ClickerStats = {
  count: number;
  best: number;
};

function App() {
  const [stats, setStats] = useState<ClickerStats>({ count: 0, best: 0 });
  const [error, setError] = useState("");

  async function loadStats() {
    try {
      const nextStats = await invoke<ClickerStats>("get_stats");
      setStats(nextStats);
      setError("");
    } catch {
      setError("Не удалось загрузить состояние кликера");
    }
  }

  async function increment(value: number) {
    try {
      const nextStats = await invoke<ClickerStats>("increment", { value });
      setStats(nextStats);
      setError("");
    } catch {
      setError("Не удалось увеличить счетчик");
    }
  }

  async function decrement(value: number) {
    try {
      const nextStats = await invoke<ClickerStats>("decrement", { value });
      setStats(nextStats);
      setError("");
    } catch {
      setError("Не удалось уменьшить счетчик");
    }
  }

  async function reset() {
    try {
      const nextStats = await invoke<ClickerStats>("reset");
      setStats(nextStats);
      setError("");
    } catch {
      setError("Не удалось сбросить счетчик");
    }
  }

  useEffect(() => {
    loadStats();
  }, []);

  return (
    <main className="container">
      <h1>Clicker</h1>
      <p className="subtitle">Rust + Tauri 2 + TypeScript + React</p>
      <div className="counter">{stats.count}</div>
      <p className="best">Лучший результат: {stats.best}</p>
      <div className="actions">
        <button onClick={() => increment(1)}>+1</button>
        <button onClick={() => increment(10)}>+10</button>
        <button onClick={() => decrement(1)}>-1</button>
        <button className="danger" onClick={reset}>
          Сброс
        </button>
      </div>
      {error ? <p className="error">{error}</p> : null}
    </main>
  );
}

export default App;
