export default function ShoppingItem({ item, onToggleBought, onUpdateQuantity }) {
    const labelId = `item-${item.id}`;
  
    return (
      <li>
        <label htmlFor={labelId}>
          <input
            id={labelId}
            type="checkbox"
            checked={item.bought}
            onChange={() => onToggleBought(item.id)}
          />
          {item.name}
        </label>
  
        <label>
          Antall
          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) => onUpdateQuantity(item.id, e.target.value)}
          />
        </label>
      </li>
    );
  }
  