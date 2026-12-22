export default function LanguageToggle({ language, onChange }) {
  return (
    <div className="lang-toggle" role="group" aria-label="Invitation language">
      <button
        type="button"
        className={language === 'en' ? 'active' : ''}
        aria-pressed={language === 'en'}
        onClick={() => onChange('en')}
      >
        English
      </button>
      <span aria-hidden="true">|</span>
      <button
        type="button"
        className={language === 'gu' ? 'active' : ''}
        aria-pressed={language === 'gu'}
        onClick={() => onChange('gu')}
      >
        ગુજરાતી
      </button>
    </div>
  )
}
