import { Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function Home() {
  return (
    <div>
      <h1>Welcome to My Favourites</h1>
      <p>I have {items.length} favourite movies and series.</p>
      <Link className="btn" to="/items">Browse favourites</Link>
    </div>
  );
}