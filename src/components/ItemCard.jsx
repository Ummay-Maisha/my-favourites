import { Link } from "react-router-dom";
export default function ItemCard({ item }) {
  return (
    <div className="card">
      <h3>{item.name}</h3>
      <p className="muted">{item.category} · {item.year}</p>
      <p className="muted">{item.type}</p>
      <Link className="btn" to={`/items/${item.id}`}>View details</Link>
    </div>
  );
}