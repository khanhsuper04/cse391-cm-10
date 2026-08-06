// Stats.jsx — CampusMart P09
import { products, inventoryValue } from '../data.js'

export default function Stats() {
  return (
    <section data-testid="cm-inventory-total">
      <p>So san pham = {products.length}</p>
      <p>Tong gia tri kho = {inventoryValue(products)}</p>
    </section>
  )
}
