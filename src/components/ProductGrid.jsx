// ProductGrid.jsx — CampusMart P09
import { products } from '../data.js'
import ProductCard from './ProductCard.jsx'

export default function ProductGrid() {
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
