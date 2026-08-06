// FilterBar.jsx — CampusMart P10 — Lifting state up
// State vẫn ở App, FilterBar chỉ nhận props + callbacks

export default function FilterBar({ categoryId, keyword, onCategoryChange, onKeywordChange }) {
  return (
    <section className="cm-filter-bar">
      <label>
        Danh muc:{" "}
        <select
          data-testid="cm-filter-category"
          value={categoryId}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="all">Tat ca</option>
          <option value="1">Ban phim</option>
          <option value="2">Chuot</option>
          <option value="3">Man hinh</option>
        </select>
      </label>

      <label>
        Tim kiem:{" "}
        <input
          type="search"
          data-testid="cm-search"
          placeholder="Tim theo ten..."
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
        />
      </label>
    </section>
  )
}
