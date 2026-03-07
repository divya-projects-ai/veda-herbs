import React from 'react';
import { useParams } from 'react-router-dom';

function ProductDetailPage() {
  const { slug } = useParams();

  return (
    <section>
      <h1 className="page-title">Product Detail</h1>
      <p className="page-subtitle">Slug: {slug}</p>
      <p>Variation, image gallery, and share actions will be added next.</p>
    </section>
  );
}

export default ProductDetailPage;
