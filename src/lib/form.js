export const EMPTY = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  location: '',
  experience: '',
  currentRole: '',
  portfolio: '',
  linkedin: '',
  skills: [],
  workAuth: '',
  cvName: '',
  cvSize: 0,
  coverLetter: '',
  startDate: '',
  salary: '',
  consent: false,
}

export const SKILLS = [
  'HTML',
  'CSS',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Vue',
  'Tailwind CSS',
  'Testing',
  'Accessibility',
  'Git',
  'Figma',
]
export const EXPERIENCE = ['Less than 1 year', '1–2 years', '3–5 years', '6+ years']
export const WORK_AUTH = [
  ['yes', 'Yes, I can work in Nigeria without sponsorship'],
  ['no', 'No, I would need sponsorship'],
  ['remote', 'I am applying for the remote role only'],
]
export const COVER_MAX = 1500

export const STEPS = [
  { id: 'personal', title: 'Personal details', fields: ['firstName', 'lastName', 'email', 'phone', 'location'] },
  { id: 'experience', title: 'Experience', fields: ['experience', 'currentRole', 'portfolio', 'linkedin', 'skills', 'workAuth'] },
  { id: 'documents', title: 'CV & cover letter', fields: ['cvName', 'coverLetter', 'startDate', 'salary'] },
  { id: 'review', title: 'Review & submit', fields: ['consent'] },
]

export const LABELS = {
  firstName: 'First name',
  lastName: 'Last name',
  email: 'Email address',
  phone: 'Phone number',
  location: 'City and country',
  experience: 'Years of frontend experience',
  currentRole: 'Current or most recent job title',
  portfolio: 'Portfolio or GitHub URL',
  linkedin: 'LinkedIn profile URL',
  skills: 'Skills',
  workAuth: 'Right to work',
  cvName: 'CV',
  cvSize: 'CV size',
  coverLetter: 'Cover letter',
  startDate: 'Earliest start date',
  salary: 'Salary expectation (monthly, NGN)',
  consent: 'Consent',
}

function isUrl(v) {
  try {
    const u = new URL(v.trim())
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch {
    return false
  }
}

export function validateField(field, a) {
  const v = a[field]
  switch (field) {
    case 'firstName':
      return !a.firstName.trim() ? 'Enter your first name.' : undefined
    case 'lastName':
      return !a.lastName.trim() ? 'Enter your last name.' : undefined
    case 'email':
      if (!a.email.trim()) return 'Enter your email address.'
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email.trim()) ? undefined : 'Enter an email address in the format name@example.com.'
    case 'phone':
      if (!a.phone.trim()) return 'Enter your phone number.'
      return /^\+?[\d\s()-]{7,20}$/.test(a.phone.trim()) ? undefined : 'Enter a phone number using digits only, like +234 801 234 5678.'
    case 'location':
      return !a.location.trim() ? 'Enter the city and country you live in.' : undefined
    case 'experience':
      return !a.experience ? 'Select how many years of experience you have.' : undefined
    case 'currentRole':
      return !a.currentRole.trim() ? 'Enter your current or most recent job title.' : undefined
    case 'portfolio':
      if (!a.portfolio.trim()) return 'Enter a link to your portfolio or GitHub.'
      return isUrl(a.portfolio) ? undefined : 'Enter a full web address starting with https://.'
    case 'linkedin':
      return a.linkedin.trim() && !isUrl(a.linkedin) ? 'Enter a full web address starting with https://, or leave this empty.' : undefined
    case 'skills':
      return a.skills.length < 3 ? `Select at least 3 skills. You have selected ${a.skills.length}.` : undefined
    case 'workAuth':
      return !a.workAuth ? 'Select whether you have the right to work.' : undefined
    case 'cvName':
      return !a.cvName ? 'Upload your CV as a PDF or Word document.' : undefined
    case 'coverLetter':
      if (a.coverLetter.trim().length < 50) return 'Write at least 50 characters about why you want this role.'
      return a.coverLetter.length > COVER_MAX ? `Cover letter must be ${COVER_MAX} characters or fewer.` : undefined
    case 'startDate': {
      if (!a.startDate) return 'Enter the earliest date you could start.'
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      return new Date(a.startDate + 'T00:00') < today ? 'Start date must be today or in the future.' : undefined
    }
    case 'salary':
      return a.salary && (Number.isNaN(Number(a.salary)) || Number(a.salary) <= 0)
        ? 'Enter salary as a number, like 850000, or leave it empty.'
        : undefined
    case 'consent':
      return !a.consent ? 'Confirm that the information you have given is accurate.' : undefined
    default:
      return v === undefined ? undefined : undefined
  }
}

export function validateStep(step, a) {
  const errors = {}
  for (const f of STEPS[step].fields) {
    const e = validateField(f, a)
    if (e) errors[f] = e
  }
  return errors
}

export const DRAFT_KEY = 'apply:draft'
