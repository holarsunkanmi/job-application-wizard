# Job Application Wizard

A four-step job application form ("Frontend Developer at Northwind Labs", a fictional company) built with Next.js and JavaScript to show production-quality form handling and accessibility.

**Live demo:** _add your Vercel URL here_

## Features
- Four steps: **Personal details → Experience → CV & cover letter → Review & submit**
- A **progress indicator** using `aria-current="step"`. You can click back to earlier steps you have completed
- **Validation for each step**, with clear, specific messages such as "Enter a full web address starting with https://."
- An **error summary** at the top of the step receives focus. Each error links to its field (or the first option of a group)
- Errors **clear as you fix them** once they have been shown
- **The draft saves automatically** to `localStorage`. When you come back, you can continue where you left off or start again
- **CV upload** checks the file type (PDF or Word) and size (up to 5 MB)
- The **cover letter** has a character counter that screen readers announce
- A **review page** with "Change" links for each section, a consent checkbox and a confirmation page with a reference number
- **Dark mode**

## Accessibility
- Follows the GOV.UK Design System error pattern: an error summary, inline errors linked with `aria-describedby`, and `aria-invalid` on fields.
- When you change step, focus moves to the new step's heading and the page title updates ("Step 2 of 4: Experience").
- Grouped inputs (skills, right to work) use `<fieldset>` and `<legend>`. Inputs use the correct `type`, `autocomplete` and `inputmode`.
- Errors are marked with an icon and text, not colour alone. Touch targets are large and the focus outline is visible.
- The app has **0 axe-core violations** on every step, including when errors are showing, at mobile and desktop sizes, in light and dark themes.

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. To deploy, import the repo into Vercel and click **Deploy**. No configuration is needed.

## Project structure

```
src/
  app/
    layout.js                  Root layout, metadata, theme script
    page.js                    Home page
  components/
    ApplicationWizard.jsx      Steps, progress, validation flow, draft saving, success page
    Steps.jsx                  The four step forms
    Fields.jsx                 Text field, hint, error text and error summary components
  lib/
    form.js                    Field labels, validation rules, step definitions
    fieldUtils.js              Shared input classes and aria-describedby helper
```

## Tech stack

Next.js 16 (App Router) · React 19 · JavaScript · Tailwind CSS v4
