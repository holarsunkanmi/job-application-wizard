import { useRef, useState } from 'react'
import { COVER_MAX, EXPERIENCE, LABELS, SKILLS, STEPS, WORK_AUTH } from '../lib/form'
import { ErrorText, Hint, TextField } from './Fields'
import { describedBy, inputCls } from '../lib/fieldUtils'

export function PersonalStep({ data, set, errors }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          name="firstName"
          value={data.firstName}
          onChange={(v) => set('firstName', v)}
          error={errors.firstName}
          autoComplete="given-name"
          spellCheck={false}
        />
        <TextField
          name="lastName"
          value={data.lastName}
          onChange={(v) => set('lastName', v)}
          error={errors.lastName}
          autoComplete="family-name"
          spellCheck={false}
        />
      </div>
      <TextField
        name="email"
        type="email"
        value={data.email}
        onChange={(v) => set('email', v)}
        error={errors.email}
        autoComplete="email"
        spellCheck={false}
        hint="We’ll only use this to contact you about your application."
      />
      <TextField
        name="phone"
        type="tel"
        value={data.phone}
        onChange={(v) => set('phone', v)}
        error={errors.phone}
        autoComplete="tel"
        hint="Include your country code, for example +234."
      />
      <TextField
        name="location"
        value={data.location}
        onChange={(v) => set('location', v)}
        error={errors.location}
        autoComplete="address-level2"
        hint="For example, Lagos, Nigeria."
      />
    </div>
  )
}

export function ExperienceStep({ data, set, errors }) {
  const toggleSkill = (s) => set('skills', data.skills.includes(s) ? data.skills.filter((x) => x !== s) : [...data.skills, s])
  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="experience" className="block font-semibold">
          {LABELS.experience}
        </label>
        <ErrorText name="experience" error={errors.experience} />
        <select
          id="experience"
          value={data.experience}
          onChange={(e) => set('experience', e.target.value)}
          aria-invalid={errors.experience ? true : undefined}
          aria-describedby={describedBy('experience', false, errors.experience)}
          className={inputCls}
        >
          <option value="">Select an option</option>
          {EXPERIENCE.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </div>
      <TextField
        name="currentRole"
        value={data.currentRole}
        onChange={(v) => set('currentRole', v)}
        error={errors.currentRole}
        autoComplete="organization-title"
      />
      <TextField
        name="portfolio"
        type="url"
        value={data.portfolio}
        onChange={(v) => set('portfolio', v)}
        error={errors.portfolio}
        autoComplete="url"
        spellCheck={false}
        placeholder="https://"
        hint="Show us something you built."
      />
      <TextField
        name="linkedin"
        type="url"
        optional
        value={data.linkedin}
        onChange={(v) => set('linkedin', v)}
        error={errors.linkedin}
        spellCheck={false}
        placeholder="https://"
      />

      <fieldset aria-describedby={describedBy('skills', true, errors.skills)}>
        <legend className="font-semibold">{LABELS.skills}</legend>
        <Hint name="skills">Select at least 3. {data.skills.length} selected.</Hint>
        <ErrorText name="skills" error={errors.skills} />
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {SKILLS.map((s, i) => (
            <label
              key={s}
              className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-sm font-medium ${data.skills.includes(s) ? 'border-blue-700 bg-blue-50 text-blue-950 dark:border-blue-400 dark:bg-blue-950 dark:text-blue-50' : 'border-slate-300 dark:border-slate-600'}`}
            >
              <input
                id={`skills-${i}`}
                type="checkbox"
                checked={data.skills.includes(s)}
                onChange={() => toggleSkill(s)}
                className="h-5 w-5 accent-blue-700"
              />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset aria-describedby={describedBy('workAuth', false, errors.workAuth)}>
        <legend className="font-semibold">Do you have the right to work in Nigeria?</legend>
        <ErrorText name="workAuth" error={errors.workAuth} />
        <div className="mt-3 space-y-2">
          {WORK_AUTH.map(([v, l], i) => (
            <label
              key={v}
              className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-300 px-3 py-3 dark:border-slate-600"
            >
              <input
                id={`workAuth-${i}`}
                type="radio"
                name="workAuth"
                value={v}
                checked={data.workAuth === v}
                onChange={() => set('workAuth', v)}
                className="mt-0.5 h-5 w-5 accent-blue-700"
              />
              <span>{l}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  )
}

const ALLOWED = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
const MAX_MB = 5

export function DocumentsStep({ data, set, errors }) {
  const fileRef = useRef(null)
  const [fileError, setFileError] = useState('')
  const cvError = fileError || errors.cvName
  const remaining = COVER_MAX - data.coverLetter.length
  const [today] = useState(() => new Date().toISOString().slice(0, 10))

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="cvName" className="block font-semibold">
          Upload your CV
        </label>
        <Hint name="cvName">PDF or Word document, up to {MAX_MB} MB.</Hint>
        <ErrorText name="cvName" error={cvError} />
        {data.cvName ? (
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-600 bg-emerald-50 px-4 py-3 dark:border-emerald-500 dark:bg-emerald-950">
            <p className="flex items-center gap-2 font-medium text-emerald-950 dark:text-emerald-50">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                <path d="M14 2v6h6" />
              </svg>
              {data.cvName} <span className="text-sm font-normal">({(data.cvSize / 1024).toFixed(0)} KB)</span>
            </p>
            <button
              type="button"
              onClick={() => {
                set('cvName', '')
                set('cvSize', 0)
                requestAnimationFrame(() => document.getElementById('cvName')?.focus())
              }}
              className="rounded-md px-2 py-1 text-sm font-semibold text-blue-800 underline underline-offset-2 dark:text-blue-300"
            >
              Remove<span className="sr-only"> {data.cvName}</span>
            </button>
          </div>
        ) : (
          <input
            ref={fileRef}
            id="cvName"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            aria-invalid={cvError ? true : undefined}
            aria-describedby={describedBy('cvName', true, cvError)}
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (!f) return
              const okType = ALLOWED.includes(f.type) || /\.(pdf|docx?)$/i.test(f.name)
              if (!okType) return setFileError('The selected file must be a PDF or Word document.')
              if (f.size > MAX_MB * 1024 * 1024) return setFileError(`The selected file must be smaller than ${MAX_MB} MB.`)
              setFileError('')
              set('cvName', f.name)
              set('cvSize', f.size)
            }}
            className="mt-2 block w-full rounded-lg border-2 border-dashed border-slate-400 bg-slate-50 p-4 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-blue-700 file:px-4 file:py-2 file:font-semibold file:text-white dark:border-slate-500 dark:bg-slate-900"
          />
        )}
      </div>

      <div>
        <label htmlFor="coverLetter" className="block font-semibold">
          Why do you want to join Northwind Labs?
        </label>
        <Hint name="coverLetter">Tell us about a project you’re proud of and what you’d bring to the team. At least 50 characters.</Hint>
        <ErrorText name="coverLetter" error={errors.coverLetter} />
        <textarea
          id="coverLetter"
          rows={7}
          value={data.coverLetter}
          onChange={(e) => set('coverLetter', e.target.value)}
          aria-invalid={errors.coverLetter ? true : undefined}
          aria-describedby={[describedBy('coverLetter', true, errors.coverLetter), 'cover-count'].filter(Boolean).join(' ')}
          className={inputCls}
        />
        <p
          id="cover-count"
          className={`mt-1 text-sm ${remaining < 0 ? 'font-semibold text-rose-700 dark:text-rose-300' : 'text-slate-600 dark:text-slate-400'}`}
          aria-live="polite"
        >
          {remaining >= 0 ? `${remaining} characters remaining` : `${-remaining} characters too many`}
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          name="startDate"
          type="date"
          min={today}
          value={data.startDate}
          onChange={(v) => set('startDate', v)}
          error={errors.startDate}
        />
        <TextField
          name="salary"
          type="text"
          inputMode="numeric"
          optional
          value={data.salary}
          onChange={(v) => set('salary', v.replace(/[^\d]/g, ''))}
          error={errors.salary}
          hint="Numbers only."
        />
      </div>
    </div>
  )
}

export function ReviewStep({ data, set, errors, onEdit }) {
  const authLabel = WORK_AUTH.find(([v]) => v === data.workAuth)?.[1] ?? ''
  const sections = [
    {
      step: 0,
      rows: [
        ['Name', `${data.firstName} ${data.lastName}`],
        [LABELS.email, data.email],
        [LABELS.phone, data.phone],
        [LABELS.location, data.location],
      ],
    },
    {
      step: 1,
      rows: [
        [LABELS.experience, data.experience],
        [LABELS.currentRole, data.currentRole],
        [LABELS.portfolio, data.portfolio],
        [LABELS.linkedin, data.linkedin || 'Not provided'],
        [LABELS.skills, data.skills.join(', ')],
        [LABELS.workAuth, authLabel],
      ],
    },
    {
      step: 2,
      rows: [
        [LABELS.cvName, data.cvName],
        [LABELS.coverLetter, data.coverLetter],
        [
          LABELS.startDate,
          data.startDate
            ? new Date(data.startDate + 'T00:00').toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric' })
            : '',
        ],
        [LABELS.salary, data.salary ? `₦${Number(data.salary).toLocaleString('en')}` : 'Not provided'],
      ],
    },
  ]

  return (
    <div className="space-y-8">
      <p className="text-slate-700 dark:text-slate-300">Check your answers before sending your application.</p>
      {sections.map(({ step, rows }) => (
        <section key={step} aria-labelledby={`review-${step}`}>
          <div className="flex items-baseline justify-between gap-3 border-b-2 border-slate-200 pb-2 dark:border-slate-700">
            <h2 id={`review-${step}`} className="text-lg font-bold">
              {STEPS[step].title}
            </h2>
            <button
              type="button"
              onClick={() => onEdit(step)}
              className="font-semibold text-blue-800 underline underline-offset-2 hover:no-underline dark:text-blue-300"
            >
              Change<span className="sr-only"> {STEPS[step].title.toLowerCase()}</span>
            </button>
          </div>
          <dl className="divide-y divide-slate-200 dark:divide-slate-800">
            {rows.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-3 sm:grid-cols-[14rem_1fr] sm:gap-4">
                <dt className="font-semibold text-slate-800 dark:text-slate-200">{k}</dt>
                <dd className="whitespace-pre-line break-words text-slate-700 dark:text-slate-300">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      <div>
        <ErrorText name="consent" error={errors.consent} />
        <label className="mt-2 flex cursor-pointer items-start gap-3 rounded-lg border border-slate-300 p-4 dark:border-slate-600">
          <input
            id="consent"
            type="checkbox"
            checked={data.consent}
            onChange={(e) => set('consent', e.target.checked)}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={describedBy('consent', false, errors.consent)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-blue-700"
          />
          <span>
            I confirm that the information in this application is accurate, and I agree to Northwind Labs storing it for 6 months for
            recruitment purposes.
          </span>
        </label>
      </div>
    </div>
  )
}
