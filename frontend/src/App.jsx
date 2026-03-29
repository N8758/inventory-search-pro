import { useState } from "react";
import useSearch from "./hooks/useSearch";

import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import ProductList from "./components/ProductList";
import EmptyState from "./components/EmptyState";


export default function App() {
  const [filters, setFilters] = useState({
    
    q: "",
    category: "",
    minPrice: "",
    maxPrice: ""
  });

  const { data, loading, error, search } = useSearch();

  const handleSearch = () => {
    search(filters);
  };
  const categories = ["Clothing", "Footwear", "Accessories", "Sportswear"];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Inventory Search</h1>

      {/* Search Input */}
      <SearchBar
        value={filters.q}
        onChange={(value) => setFilters({ ...filters, q: value })}
      />

      {/* Filters */}
      <Filters
        filters={filters}
        setFilters={setFilters}
        onSearch={handleSearch}
         categories={categories}
      />

      {/* States */}
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && data.length === 0 && <EmptyState />}

      {!loading && data.length > 0 && (
        <>
          <p>{data.length} results found</p>
          <ProductList data={data} />
        </>
      )}
    </div>
  );
}