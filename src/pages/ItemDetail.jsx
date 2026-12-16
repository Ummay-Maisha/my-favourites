import { useParams, useNavigate } from "react-router-dom";

import { items } from "../data/items.js";
import StatusMessage from "../components/StatusMessage.jsx";

export default function ItemDetail() {
  const { id } = useParams();         
  const navigate = useNavigate();

  const item = items.find((i) => i.id === Number(id));

  if (!item) {
    return (
      <div>
        <StatusMessage type="error">Nothing has the id "{id}".</StatusMessage>
        <button className="btn" onClick={() => navigate("/items")}>
          Back to the list
        </button>
      </div>
    );
  }
  return (
    <div>
      <h1>{item.name}</h1>
      <div className="card">
        <p><strong>ID:</strong> {item.id}</p>
        <p><strong>Category:</strong> {item.category}</p>
        <p><strong>Year:</strong> {item.year}</p>
        <p><strong>Type:</strong> {item.type}</p>
      </div>
      <button className="btn" onClick={() => navigate("/items")}>
        Back to the list
      </button>
    </div>
  );
}