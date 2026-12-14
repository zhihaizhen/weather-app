import { getTranslations } from 'next-intl/server'

const Footer = async () => {
  const t = await getTranslations('footer')

  return (
    <footer className="mt-auto border-t border-slate-200 px-4 py-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
      <a
        href="https://open-meteo.com/"
        target="_blank"
        rel="noreferrer"
        className="underline-offset-2 hover:underline"
      >
        {t('source')}
      </a>
      <p className="mt-1">{t('note')}</p>
    </footer>
  )
}

export default Footer
