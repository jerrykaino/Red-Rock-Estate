# Testing and validation

Implemented 15 December 2026.

- Static source reviewed for broken local references.
- Listing rendering, search, status filter, sort, block-prefill, menu, dialog and form validation implemented in JavaScript.
- Contact form intentionally does not claim submission or booking: it explains that verified contact-channel activation is pending.
- Responsive CSS includes desktop, tablet and mobile breakpoints and reduced-motion handling.

## Pending local visual checks

No browser automation/runtime screenshot facility was available during this implementation. Review locally using a static server at 1440×900, 768×1024 and 390×844 before production release. Confirm the provided contact records and replace the sitemap placeholder domain before deployment.
