// App.jsx — CampusMart P10
// {/* CM_EXPECT filter_counts=8,3,3,2 search_ra=2 first_sorted_sku=MS-03 */}

import { useState } from 'react'
import Header from './components/Header.jsx'
import CategoryList from './components/CategoryList.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import FilterBar from './components/FilterBar.jsx'
import Stats from './components/Stats.jsx'
import { products } from './data.js'

export default function App() {
  // State: categoryId, keyword, sortAsc — tất cả state ở App (lifting state up)
  const [categoryId, setCategoryId] = useState("all")
  const [keyword, setKeyword] = useState("")
  const [sortAsc, setSortAsc] = useState(false)

  // Derived data — KHÔNG có state mảng filteredProducts
  // Bước 1: filter theo danh mục
  let visible = categoryId === "all"
    ? products
    : products.filter((p) => p.category_id === Number(categoryId))

  // Bước 2: filter theo keyword (AND với bước 1)
  if (keyword.trim() !== "") {
    visible = visible.filter((p) =>
      p.name.toLowerCase().includes(keyword.toLowerCase())
    )
  }

  // Bước 3: sort giá tăng dần (không mutate mảng gốc)
  if (sortAsc) {
    visible = [...visible].sort((a, b) => a.price - b.price)
  }

  return (
    <>
      {/* CM_EXPECT filter_counts=8,3,3,2 search_ra=2 first_sorted_sku=MS-03 */}
      <Header />
      <main className="cm-main" id="main-content">
        <Stats />
        <CategoryList />

        {/* FilterBar nhận props + callbacks — state vẫn ở App */}
        <FilterBar
          categoryId={categoryId}
          keyword={keyword}
          onCategoryChange={setCategoryId}
          onKeywordChange={setKeyword}
        />

        <div className="cm-toolbar">
          <p data-testid="cm-visible-count">Hien thi: {visible.length} san pham</p>
          <button data-testid="cm-sort-price" onClick={() => setSortAsc((prev) => !prev)}>
            Gia tang dan
          </button>
        </div>

        <ProductGrid products={visible} />
      </main>
      <footer>
        <p>CSE391 / Buoi 10</p>
      </footer>
    </>
  )
}
