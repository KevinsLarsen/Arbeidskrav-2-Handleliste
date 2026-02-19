import ShoppingItem from "./ShoppingItem.jsx";

export default function ShoppingList({ items, onToggleBought, onUpdateQuantity }) {
  return (
    <section>
      <h2>Varer</h2>

      {items.length === 0 ? <p>Handlelista er tom.</p> : null}

      <ul aria-label="Handleliste">
        {items.map((item) => (
          <ShoppingItem
            key={item.id}
            item={item}
            onToggleBought={onToggleBought}
            onUpdateQuantity={onUpdateQuantity}
          />
        ))}
      </ul>
    </section>
  );
}
