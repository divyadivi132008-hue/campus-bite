import { Clock, Plus } from "lucide-react";

export default function Menu({ items = [], onAddToCart }) {
  if (!items.length) {
    return (
      <div className="cb-empty">
        No items match your filter. Try clearing the search or diet filter.
      </div>
    );
  }

  return (
    <div className="cb-grid">
      {items.map((item) => (
        <article className="cb-card" key={item.id}>
          <div className="cb-card-media">
            <img src={item.image} alt={item.name} loading="lazy" />
            <span className="cb-badge">{item.badge}</span>
          </div>

          <div className="cb-card-body">
            <div className="cb-card-top">
              <h3>{item.name}</h3>
              <strong>₹{item.price}</strong>
            </div>
            <p>{item.description}</p>

            <div className="cb-card-meta">
              <span>
                <Clock size={13} /> {item.prepMins} mins
              </span>
              <span className={item.stock === "Low Stock" ? "stock low" : "stock"}>
                {item.stock}
              </span>
            </div>

            <button
              type="button"
              className="cb-add-btn"
              onClick={() => onAddToCart(item)}
            >
              <Plus size={16} /> Add to Tray
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}