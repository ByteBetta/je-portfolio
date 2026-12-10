export default function SectionHeader({ label, title, subtitle }) {
  return (
    <header className="section-header">
      <span className="section-header__eyebrow">
        <span className="section-header__square" aria-hidden="true" />
        {label}
      </span>
      {title && (
        <h2 className="section-header__title">
          {title}
          {/* Underline drawn like a pen: one pass right, then a quicker pass back */}
          <svg className="section-header__line" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <g filter="url(#doodle-boil)">
              <path pathLength="1" d="M3 9 C 50 3, 120 12, 197 5" />
              <path pathLength="1" d="M186 9 C 140 11, 70 7, 14 12" />
            </g>
          </svg>
        </h2>
      )}
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </header>
  )
}
