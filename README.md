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
### SOMA × KINE | Camera-based movement research

I built a browser-based research prototype for exploring how camera-derived pose drives a 3D anatomical avatar. The original Studio brings together live camera tracking, anatomy, gait review, and research tools. Joint-angle accuracy and physical iPad performance are still being evaluated.

[Open the public SOMA iPad Studio](https://soma-kine-ipad-studio.outstandingkelp.chatgpt.site)

### SPECTER | Defensive monitoring and hardware validation

I built SPECTER to investigate system activity and preserve evidence for review. In a hardware test, I programmed a Raspberry Pi Pico 2 W to output a 1 Hz signal and measured it with a USB logic analyzer. The five-second capture recorded five complete pulses at an average of 0.99986 Hz. This was one baseline run; it shows what the setup measured, without claiming calibration or live iPad monitoring.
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
