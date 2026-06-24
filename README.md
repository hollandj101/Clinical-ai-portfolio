# Holland Jacobs — Clinical AI Tools

I'm a clinical rehab technician moving into clinical informatics. After three-plus
years on the floor — documenting care, tracking patient data, and training
technicians — I started building the software I wished those settings had.

This repo holds the source for three production clinical-AI tools I designed,
built, and deployed, plus my portfolio site.

- **Portfolio:** https://hollandport.netlify.app/
- **LinkedIn:** https://www.linkedin.com/in/holland-jacobs-952a47265

---

## Projects

### KINE-AI — clinical decision support
A web app with an embedded AI assistant delivering evidence-grounded guidance
across 11 clinical roles and 15 functional modules (physical and occupational
therapy, speech, neuro monitoring, internal medicine, cardiology).

- **Live:** https://praxiskine.netlify.app/
- **Built for safety:** PHI scrubbing strips names, SSNs, addresses, and dates of
  birth before any text leaves the device; evidence-grounded responses; an
  offline-resilient core reference that works even when the AI is unreachable.
- **Stack:** HTML / JS, Anthropic API, streaming with fallback, Netlify.
- **File:** `kine-ai.html`

### CodeAgent Pro — medical coding & data integrity
A coding and auditing workstation: SQL-based validation, encounter-level code
review, and ICD-10 workflows in a reporting dashboard built for accuracy and
oversight.

- **Live:** https://codeagentpro.netlify.app/
- **Stack:** HTML / JS, Anthropic API, SQL validation, Netlify.
- **File:** `codeagent-pro.html`

### PulseIQ — recovery monitoring with safety rails
A React app pairing recovery and performance monitoring with an AI assistant.
Includes clinical safety screening, crisis escalation, and alert routing that
points a user toward appropriate care instead of generic advice.

- **Live:** https://pulseiqx.netlify.app/
- **Stack:** React, Anthropic API, SSE streaming, Netlify.
- **File:** `pulseiq.html`

---

## Engineering notes

- **The API key never ships in the browser.** All three apps call a serverless
  proxy (`claude-proxy.js`, a Netlify Function) that adds the key from a
  server-side environment variable and streams responses back — so the key stays
  on the server and the apps work for any visitor.
- Each app is a self-contained, production-deployed build.

---

## About

Dual B.S. in Kinesiology and Business Administration (University of North Texas,
2025). Open to Clinical Informatics Analyst roles. Currently going deeper on
EHR-integrated builds and healthcare interoperability standards (HL7 / FHIR,
SNOMED CT, LOINC).
