// CategoryList.jsx — CampusMart P09
import { categories } from '../data.js'

export default function CategoryList() {
  return (
    <section id="categories">
      <h2>Danh muc san pham</h2>
      <ul data-testid="cm-category-list">
        {categories.map((c) => (
          <li key={c.id}>{c.name}</li>
        ))}
      </ul>
    </section>
  )
}
