export const inputCls =
  'mt-1.5 block w-full rounded-lg border border-slate-400 bg-white px-3 py-2.5 text-base text-slate-900 shadow-sm dark:border-slate-500 dark:bg-slate-950 dark:text-slate-100 aria-[invalid=true]:border-2 aria-[invalid=true]:border-rose-700 dark:aria-[invalid=true]:border-rose-400'

export function describedBy(name, hint, error) {
  return [hint ? `${name}-hint` : '', error ? `${name}-error` : ''].filter(Boolean).join(' ') || undefined
}
