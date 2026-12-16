import { useState } from "react";

import { items } from "../data/items.js";
import ItemCard from "../components/ItemCard.jsx";
import StatusMessage from "../components/StatusMessage.jsx";

export default function Items() {

  const [search, setSearch] = useState("");

  const visible = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Favourites</h1>

      <input
        className="search"
        type="search"
        placeholder="Type a title..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <p className="muted">Showing {visible.length} of {items.length}</p>

      {visible.length === 0 ? (
        <StatusMessage type="empty">Nothing found.</StatusMessage>
      ) : (
        <div className="grid">
          {visible.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
