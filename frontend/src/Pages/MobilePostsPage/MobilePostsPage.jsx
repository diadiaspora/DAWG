import { useState } from "react";
import HootVertical from "../../Components/HootVertical/HootVertical";
import "./MobilePostsPage.css";

export default function MobilePostsPage({ user, hoots = [] }) {
  const [search, setSearch] = useState("");

  const filteredHoots = hoots.filter((hoot) => {
    const term = search.toLowerCase().trim();

    return (
      !term ||
      hoot.title?.toLowerCase().includes(term) ||
      hoot.text?.toLowerCase().includes(term) ||
      hoot.category?.toLowerCase().includes(term) ||
      hoot.author?.username?.toLowerCase().includes(term)
    );
  });

  return (
    <section className="mobile-posts-page">
      <div className="mobile-posts-search">
        <input
          type="search"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <HootVertical
        hoots={filteredHoots}
        user={user}
        limit={20}
        showLoadMore={true}
      />
    </section>
  );
}
