import { Icon } from '@bingox/ui'
import { language, setLanguage, t } from './i18n'

export function Language() {
  return (
    <button
      type="button"
      class="language-picker"
      title={t('switchLanguage')}
      aria-label={t('switchLanguage')}
      onClick={() => setLanguage(language() === 'en' ? 'zh' : 'en')}
    >
      <Icon name="language" size={18} />
      <span aria-hidden="true">{language() === 'en' ? 'EN' : '中文'}</span>
    </button>
  )
}
