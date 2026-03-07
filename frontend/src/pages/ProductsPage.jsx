import React, { useMemo, useState } from 'react';

const SAMPLE_PRODUCTS = [
  { id: 1, name: 'Amla Powder', category: 'Skin and Hair Care', price: 299, offerPrice: 249 },
  { id: 2, name: 'Moringa Powder', category: 'Immunity and Wellness', price: 399, offerPrice: 319 },
  { id: 3, name: 'Ashwagandha Powder', category: 'Men Wellness', price: 350, offerPrice: 300 },
];

function ProductsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('name_asc');

  const filtered = useMemo(() => {
    let rows = SAMPLE_PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes(query.toLowerCase()),
    );

    if (category !== 'all') {
      rows = rows.filter((p) => p.category === category);
    }

    rows.sort((a, b) => {
      if (sort === 'price_asc') return a.offerPrice - b.offerPrice;
      if (sort === 'price_desc') return b.offerPrice - a.offerPrice;
      if (sort === 'name_desc') return b.name.localeCompare(a.name);
      return a.name.localeCompare(b.name);
    });

    return rows;
  }, [query, category, sort]);

  return (
    <section>
      <h1 className="page-title">Products</h1>
      <p className="page-subtitle">Search by name, filter by category, and sort by price/name.</p>

      <div className="toolbar">
        <input
          className="input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by product name"
        />
        <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All Categories</option>
          <option value="Skin and Hair Care">Skin and Hair Care</option>
          <option value="Immunity and Wellness">Immunity and Wellness</option>
          <option value="Men Wellness">Men Wellness</option>
        </select>
        <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="name_asc">Name A-Z</option>
          <option value="name_desc">Name Z-A</option>
          <option value="price_asc">Price Low to High</option>
          <option value="price_desc">Price High to Low</option>
        </select>
      </div>

      <div className="product-grid">
        {filtered.map((product) => (
          <article key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p>{product.category}</p>
            <p>
              <span className="price-old">Rs. {product.price}</span>{' '}
              <span className="price-new">Rs. {product.offerPrice}</span>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProductsPage;
