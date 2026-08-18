import { useI18n } from '../i18n/LanguageContext'
import type { Lang } from '../i18n/translations'

export function LanguageSwitcher() {
  const { lang, setLang } = useI18n()

  const pick = (next: Lang) => {
    if (next !== lang) setLang(next)
  }

  return (
    <div className="lang-switch" role="group" aria-label="Language">
      <button
        type="button"
        className={lang === 'ru' ? 'is-active' : ''}
        onClick={() => pick('ru')}
      >
        RU
      </button>
      <button
        type="button"
        className={lang === 'uz' ? 'is-active' : ''}
        onClick={() => pick('uz')}
      >
        UZ
      </button>
    </div>
  )
}
