# Contributing

Thank you for considering a contribution to Arabic-French Web Starter!

## Ways to contribute

- Report a reproducible bug.
- Improve Arabic or French wording.
- Improve accessibility or responsive behavior.
- Add a small, reusable HTML/CSS example.
- Improve documentation.

## Before submitting

1. Keep the project dependency-free unless a change is discussed first.
2. Use semantic HTML and accessible labels.
3. Test both Arabic (`rtl`) and French (`ltr`).
4. Check a narrow mobile viewport and a desktop viewport.
5. Keep changes focused and explain why they are useful.

## Pull request checklist

- [ ] The change has a clear purpose.
- [ ] Arabic and French layouts have been checked.
- [ ] No unrelated files were changed.
- [ ] Documentation was updated when needed.
- [ ] No secrets, tokens, or private information were added.

For larger changes, open an issue first to discuss the proposal.

## Contributing to the template library

The template library lives in `templates.html`, `templates.css`, and `templates.js`. Keep it framework-free and avoid external assets so downloaded templates remain standalone and work on GitHub Pages.

When changing a template, check its Arabic RTL and French LTR content, mobile navigation, preview dialog, copied source, and downloaded HTML. Keep preview content isolated in the sandboxed iframe and do not insert untrusted HTML. Add or update localized interface text in both languages, including accessible names and status messages.

In an issue or pull request, describe the user-facing change, list the template(s) affected, and note the browser and viewport sizes used for testing.
