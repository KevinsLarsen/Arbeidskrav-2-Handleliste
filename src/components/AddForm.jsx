import { useState } from "react";

export default function AddForm({ onAddItem }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onAddItem({ name, quantity });

    if (name.trim() && quantity) {
      setName("");
      setQuantity("");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <fieldset>
        <legend>Legg til vare</legend>

        <label>
          Vare
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="f.eks. Egg"
          />
        </label>

        <label>
          Antall
          <input
            type="number"
            inputMode="numeric"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="f.eks. 3"
          />
        </label>

        <button type="submit">Legg til</button>
      </fieldset>
    </form>
  );
}
