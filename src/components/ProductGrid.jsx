// ProductGrid.jsx — CampusMart P10
// Nhận products qua props (derived data từ App)
import ProductCard from './ProductCard.jsx'

export default function ProductGrid({ products }) {
  return (
    <section id="products">
      <h2>San pham</h2>
      <div className="cm-grid" data-testid="cm-product-table">
        {products.map((p) => (
          <ProductCard key={p.sku} product={p} />
        ))}
      </div>
    </section>
  )
}
