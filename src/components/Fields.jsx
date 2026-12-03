import { LABELS } from '../lib/form'
import { describedBy, inputCls } from '../lib/fieldUtils'

export function Hint({ name, children }) {
  return (
    <p id={`${name}-hint`} className="mt-1 text-sm text-slate-600 dark:text-slate-400">
      {children}
    </p>
  )
}

export function ErrorText({ name, error }) {
  if (!error) return null
  return (
    <p id={`${name}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-semibold text-rose-700 dark:text-rose-300">
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        className="mt-0.5 shrink-0"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4M12 16h.01" />
      </svg>
      <span>
        <span className="sr-only">Error: </span>
        {error}
      </span>
    </p>
  )
}

export function TextField({ name, value, onChange, error, hint, optional, label, ...rest }) {
  return (
    <div>
      <label htmlFor={name} className="block font-semibold text-slate-900 dark:text-slate-100">
        {label ?? LABELS[name]}
        {optional && <span className="font-normal text-slate-600 dark:text-slate-400"> (optional)</span>}
      </label>
      {hint && <Hint name={name}>{hint}</Hint>}
      <ErrorText name={name} error={error} />
      <input
        id={name}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, !!hint, error)}
        className={inputCls}
        {...rest}
      />
    </div>
  )
}

/** GOV.UK-style error summary. Receives focus when shown so screen readers announce it. */
export function ErrorSummary({ errors, summaryRef }) {
  const list = Object.entries(errors)
  if (list.length === 0) return null
  return (
    <div
      ref={summaryRef}
      tabIndex={-1}
      role="alert"
      aria-labelledby="error-summary-title"
      className="mb-8 rounded-xl border-4 border-rose-700 bg-white p-5 focus:outline-none dark:border-rose-400 dark:bg-slate-900"
    >
      <h2 id="error-summary-title" className="text-lg font-bold text-slate-900 dark:text-white">
        There is a problem
      </h2>
      <ul className="mt-2 space-y-1">
        {list.map(([field, msg]) => (
          <li key={field}>
            <a
              href={`#${field === 'skills' || field === 'workAuth' ? `${field}-0` : field}`}
              onClick={(e) => {
                e.preventDefault()
                const el = document.getElementById(field === 'skills' || field === 'workAuth' ? `${field}-0` : field)
                el?.focus()
                el?.scrollIntoView({ block: 'center' })
              }}
              className="font-semibold text-rose-700 underline underline-offset-2 dark:text-rose-300"
            >
              {msg}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
