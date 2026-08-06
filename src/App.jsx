// App.jsx — CampusMart P09
// {/* CM_EXPECT product_count=8 inventory_value=41380000 components=Header,CategoryList,ProductGrid,ProductCard,Stats */}

import Header from './components/Header.jsx'
import CategoryList from './components/CategoryList.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import Stats from './components/Stats.jsx'

export default function App() {
  return (
    <>
      {/* CM_EXPECT product_count=8 inventory_value=41380000 components=Header,CategoryList,ProductGrid,ProductCard,Stats */}
      <Header />
      <main className="cm-main" id="main-content">
        <Stats />
        <CategoryList />
        <ProductGrid />
      </main>
      <footer>
        <p>CSE391 / Buoi 9</p>
      </footer>
    </>
  )
}
