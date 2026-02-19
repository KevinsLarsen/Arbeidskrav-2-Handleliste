import { useMemo, useState } from "react";
import AddForm from "./components/AddForm.jsx";
import ShoppingList from "./components/ShoppingList.jsx";

const initialItems = [
  { id: crypto.randomUUID(), name: "Melk", quantity: 2, bought: true },
  { id: crypto.randomUUID(), name: "Brød", quantity: 1, bought: false },
];

export default function App() {
  const [items, setItems] = useState(initialItems);
  const [error, setError] = useState("");

  const sortedItems = useMemo(() => items, [items]);

  function addItem({ name, quantity }) {
    setError("");

    const trimmed = name.trim();

    if (!trimmed && !quantity) {
      setError("Du må skrive inn både varenavn og antall.");
      return;
    }
    if (!trimmed) {
      setError("Du mangler varenavn.");
      return;
    }
    if (!quantity) {
      setError("Du mangler antall.");
      return;
    }

    const q = Number(quantity);
    if (!Number.isFinite(q) || q <= 0) {
      setError("Antall må være et tall større enn 0.");
      return;
    }

    const newItem = {
      id: crypto.randomUUID(),
      name: trimmed,
      quantity: q,
      bought: false,
    };

    
    setItems((prev) => [newItem, ...prev]);
  }

  function toggleBought(id) {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, bought: !item.bought } : item))
    );
  }

  function updateQuantity(id, nextQuantity) {
    const q = Number(nextQuantity);

    if (!Number.isFinite(q) || q <= 0) return;

    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: q } : item))
    );
  }

  return (
    <main>
      <header>
        <h1>Handleliste</h1>
        {error ? <p role="alert">{error}</p> : null}
      </header>

      <section aria-label="Legg til vare">
        <AddForm onAddItem={addItem} />
      </section>

      <section aria-label="Liste">
        <ShoppingList
          items={sortedItems}
          onToggleBought={toggleBought}
          onUpdateQuantity={updateQuantity}
        />
      </section>
    </main>
  );
}
