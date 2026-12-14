import type { ReactNode } from 'react'

import clsx from 'clsx'

interface StatePanelProps {
  title: string
  body: string
  action?: ReactNode
  children?: ReactNode
  tone?: 'neutral' | 'danger'
}

const StatePanel = ({
  title,
  body,
  action,
  children,
  tone = 'neutral',
}: StatePanelProps) => {
  return (
    <div
      className={clsx(
        'rounded-3xl border px-6 py-10 text-center shadow-card',
        tone === 'danger'
          ? 'border-rose-200 bg-rose-50 text-rose-950 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-50'
          : 'border-dashed border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100',
      )}
    >
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">
        {body}
      </p>
      {children ? <div className="mt-6">{children}</div> : null}
      {action ? <div className="mt-6 flex justify-center">{action}</div> : null}
    </div>
  )
}

export default StatePanel
