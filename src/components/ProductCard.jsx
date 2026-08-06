// ProductCard.jsx — CampusMart P09
import { categoryName } from '../data.js'

export default function ProductCard({ product }) {
  const { sku, name, category_id, price, qty } = product

  return (
    <article className="cm-card" data-testid="cm-product-row" data-sku={sku}>
      <h3>{name}</h3>
      <p className="cm-card-cat">{categoryName(category_id)}</p>
      <p className="cm-card-price">{price}</p>
      <p className="cm-stock">So luong: {qty}</p>
    </article>
  )
}
