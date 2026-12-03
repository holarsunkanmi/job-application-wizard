'use client'

import { useHydrated } from '@/lib/useHydrated'
import { useEffect, useRef, useState } from 'react'
import { DRAFT_KEY, EMPTY, STEPS, validateField, validateStep } from '@/lib/form'
import { useTheme } from '@/lib/useTheme'
import { ErrorSummary } from './Fields'
import { DocumentsStep, ExperienceStep, PersonalStep, ReviewStep } from './Steps'

function readDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function ApplicationWizardInner() {
  const { theme, toggle } = useTheme('apply:theme')
  const [initialDraft] = useState(readDraft)
  const [resumePrompt, setResumePrompt] = useState(() => !!initialDraft && JSON.stringify(initialDraft.data) !== JSON.stringify(EMPTY))
  const [data, setData] = useState(EMPTY)
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState({})
  const [savedAt, setSavedAt] = useState(null)
  const [submitted, setSubmitted] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const headingRef = useRef(null)
  const summaryRef = useRef(null)
  const firstRender = useRef(true)

  // Autosave the draft (debounced) whenever answers change, unless the resume prompt is still open.
  useEffect(() => {
    if (resumePrompt || submitted) return
    if (JSON.stringify(data) === JSON.stringify(EMPTY)) return
    const t = setTimeout(() => {
      const now = Date.now()
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ data, step, savedAt: now }))
        setSavedAt(now)
      } catch {
        /* ignore */
      }
    }, 600)
    return () => clearTimeout(t)
  }, [data, step, resumePrompt, submitted])

  // Move focus to the step heading whenever the step changes (not on first load).
  useEffect(() => {
    document.title = submitted
      ? 'Application sent | Northwind Labs'
      : `Step ${step + 1} of ${STEPS.length}: ${STEPS[step].title} | Apply to Northwind Labs`
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    headingRef.current?.focus()
    window.scrollTo({ top: 0 })
  }, [step, submitted])

  function set(key, value) {
    setData((d) => {
      const next = { ...d, [key]: value }
      // Once a field has shown an error, re-check it as the user types so the error clears promptly.
      setErrors((errs) => {
        if (!(key in errs)) return errs
        const msg = validateField(key, next)
        const copy = { ...errs }
        if (msg) copy[key] = msg
        else delete copy[key]
        return copy
      })
      return next
    })
  }

  function goTo(n, current = data) {
    setErrors({})
    setStep(n)
    // Save immediately on step changes so a reload resumes on the right step.
    if (JSON.stringify(current) !== JSON.stringify(EMPTY)) {
      try {
        const now = Date.now()
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ data: current, step: n, savedAt: now }))
        setSavedAt(now)
      } catch {
        /* ignore */
      }
    }
  }

  function next(e) {
    e.preventDefault()
    const errs = validateStep(step, data)
    setErrors(errs)
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    if (step < STEPS.length - 1) {
      goTo(step + 1)
      return
    }
    setSubmitting(true)
    setTimeout(() => {
      const ref = `NWL-${Date.now().toString(36).toUpperCase().slice(-6)}`
      try {
        localStorage.removeItem(DRAFT_KEY)
      } catch {
        /* ignore */
      }
      setSubmitting(false)
      setSubmitted(ref)
    }, 900)
  }

  function startOver() {
    try {
      localStorage.removeItem(DRAFT_KEY)
    } catch {
      /* ignore */
    }
    setData(EMPTY)
    setStep(0)
    setErrors({})
    setSavedAt(null)
    setSubmitted(null)
    setResumePrompt(false)
  }

  const StepBody = [PersonalStep, ExperienceStep, DocumentsStep][step]

  return (
    <div className="min-h-dvh bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <header className="bg-slate-900 text-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/favicon.svg" alt="" width={30} height={30} />
            <span className="font-bold tracking-tight">Northwind Labs Careers</span>
          </div>
          <button
            type="button"
            onClick={toggle}
            aria-pressed={theme === 'dark'}
            aria-label="Dark mode"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg hover:bg-white/10"
          >
            {theme === 'dark' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
          </button>
        </div>
        <div className="mx-auto max-w-3xl px-4 pb-6 pt-2 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-300">Job application</p>
          <p className="mt-1 text-2xl font-bold sm:text-3xl">Frontend Developer</p>
          <p className="mt-1 text-slate-300">Lagos, Nigeria or remote · Full-time</p>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="mx-auto max-w-3xl px-4 py-8 focus:outline-none sm:px-6">
        {submitted ? (
          <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-10 dark:bg-slate-900">
            <div className="rounded-xl bg-emerald-700 p-6 text-center text-white">
              <h1 ref={headingRef} tabIndex={-1} className="text-3xl font-bold focus:outline-none">
                Application sent
              </h1>
              <p className="mt-3 text-lg">Your reference number is</p>
              <p className="mt-1 text-2xl font-bold tracking-wider">{submitted}</p>
            </div>
            <h2 className="mt-8 text-xl font-bold">What happens next</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-6 text-slate-700 dark:text-slate-300">
              <li>
                We’ll send a confirmation to <strong className="text-slate-900 dark:text-white">{data.email}</strong>.
              </li>
              <li>Our team will review your application within 5 working days.</li>
              <li>If shortlisted, we’ll invite you to a 30-minute intro call.</li>
            </ol>
            <p className="mt-6 text-sm text-slate-600 dark:text-slate-400">This is a demo form, so nothing was actually sent.</p>
            <button
              type="button"
              onClick={startOver}
              className="mt-6 rounded-lg border-2 border-blue-700 px-5 py-2.5 font-semibold text-blue-800 hover:bg-blue-50 dark:border-blue-400 dark:text-blue-200 dark:hover:bg-slate-800"
            >
              Start a new application
            </button>
          </div>
        ) : (
          <>
            {resumePrompt && initialDraft && (
              <section
                aria-labelledby="resume-h"
                className="mb-6 rounded-xl border-l-8 border-blue-700 bg-white p-5 shadow-sm dark:border-blue-400 dark:bg-slate-900"
              >
                <h2 id="resume-h" className="text-lg font-bold">
                  You have a saved draft
                </h2>
                <p className="mt-1 text-slate-700 dark:text-slate-300">
                  Saved {new Date(initialDraft.savedAt).toLocaleString('en', { dateStyle: 'medium', timeStyle: 'short' })}, on step{' '}
                  {initialDraft.step + 1} of {STEPS.length}.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const restored = { ...EMPTY, ...initialDraft.data }
                      setData(restored)
                      setResumePrompt(false)
                      goTo(Math.min(initialDraft.step, STEPS.length - 1), restored)
                      requestAnimationFrame(() => headingRef.current?.focus())
                    }}
                    className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800"
                  >
                    Continue where I left off
                  </button>
                  <button
                    type="button"
                    onClick={startOver}
                    className="rounded-lg px-4 py-2 font-semibold text-blue-800 underline underline-offset-2 dark:text-blue-300"
                  >
                    Start again
                  </button>
                </div>
              </section>
            )}

            <nav aria-label="Application progress" className="mb-6">
              <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
                Step {step + 1} of {STEPS.length}
              </p>
              <ol className="grid grid-cols-4 gap-2">
                {STEPS.map((s, i) => {
                  const done = i < step
                  const current = i === step
                  const content = (
                    <>
                      <span
                        className={`block h-2 rounded-full ${done ? 'bg-blue-700 dark:bg-blue-400' : current ? 'bg-blue-700/60 dark:bg-blue-400/60' : 'bg-slate-300 dark:bg-slate-700'}`}
                        aria-hidden="true"
                      />
                      <span
                        className={`mt-2 hidden text-sm sm:block ${current ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}
                      >
                        {s.title}
                      </span>
                      <span className="sr-only">
                        {s.title}
                        {done ? ', completed' : current ? '' : ', not started'}
                      </span>
                    </>
                  )
                  return (
                    <li key={s.id} aria-current={current ? 'step' : undefined}>
                      {done ? (
                        <button type="button" onClick={() => goTo(i)} className="block w-full rounded text-left hover:underline">
                          {content}
                        </button>
                      ) : (
                        <span className="block">{content}</span>
                      )}
                    </li>
                  )
                })}
              </ol>
            </nav>

            <form onSubmit={next} noValidate className="rounded-2xl bg-white p-5 shadow-sm sm:p-8 dark:bg-slate-900">
              <ErrorSummary errors={errors} summaryRef={summaryRef} />
              <h1 ref={headingRef} tabIndex={-1} className="mb-6 text-2xl font-bold focus:outline-none sm:text-3xl">
                {STEPS[step].title}
              </h1>
              {step < 3 ? (
                <StepBody data={data} set={set} errors={errors} />
              ) : (
                <ReviewStep data={data} set={set} errors={errors} onEdit={goTo} />
              )}

              <div className="mt-10 flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
                <div className="flex items-center gap-4">
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => goTo(step - 1)}
                      className="rounded-lg px-4 py-2.5 font-semibold text-blue-800 underline underline-offset-2 hover:no-underline dark:text-blue-300"
                    >
                      Back
                    </button>
                  )}
                  <p className="text-sm text-slate-600 dark:text-slate-400" role="status">
                    {savedAt ? `Draft saved at ${new Date(savedAt).toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' })}` : ''}
                  </p>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white shadow-sm hover:bg-blue-800 disabled:cursor-wait disabled:opacity-80"
                >
                  {step === STEPS.length - 1 ? (submitting ? 'Sending…' : 'Send application') : 'Continue'}
                </button>
              </div>
            </form>
          </>
        )}
      </main>
    </div>
  )
}

export default function ApplicationWizard() {
  // The app reads saved settings from localStorage, which only exists in the browser.
  // Render a plain shell on the server and the real app once hydrated.
  const hydrated = useHydrated()
  if (!hydrated) {
    return (
      <div className="min-h-dvh bg-slate-100 dark:bg-slate-950">
        <p role="status" className="sr-only">Loading…</p>
      </div>
    )
  }
  return <ApplicationWizardInner />
}
