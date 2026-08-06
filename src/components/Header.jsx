// Header.jsx — CampusMart P09

export default function Header() {
  return (
    <header className="cm-header">
      <h1 data-testid="cm-brand">CampusMart</h1>
      <nav className="cm-nav" data-testid="cm-nav" aria-label="Menu chinh">
        <ul>
          <li><a href="#categories">Trang chu</a></li>
          <li><a href="#products">San pham</a></li>
          <li><a href="#about">Gioi thieu</a></li>
        </ul>
      </nav>
    </header>
  )
}
