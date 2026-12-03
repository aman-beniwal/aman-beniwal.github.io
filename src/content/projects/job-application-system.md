---
title: 'Job Application System | A Controlled Resume Engine'
emoji: '📄'
summary: 'A system that turns a job description into a tailored, truthful one-page resume and an honest fit score, built only from facts I have approved.'
bullets:
  - 'Builds every resume fresh from a verified master profile, so old resumes never contaminate a new one and nothing gets fabricated.'
  - 'Scores fit honestly and skips weak matches, then builds a checked one-page PDF with one AI call plus a script. The redesign cut the cost per resume from millions of tokens to about 25,000.'
tags: ['AI', 'Automation', 'Systems']
status: 'ongoing'
order: 5
date: 2025-08-20
---

> A controlled decision and document-production system for serious applications. Given a verified evidence base and a job description, it decides what should lead, what should be cut, and where human judgement has to stay in the loop.

<p class="proj-flow-label">Workflow</p>

```mermaid
flowchart TB
  A[JD or tracker row] --> B[Extract role, must-haves,<br/>application method]
  B --> C[Fit score and honest-no gate]
  C --> D[Select correct role lens]
  D --> E[Map verified evidence<br/>to role requirements]
  E --> F[One AI call writes<br/>a small plan]
  F --> G[Fresh one-page build<br/>from master profile]
  G --> H[Lint + source checks<br/>+ PDF page review]
  H --> I[Optional research, outreach,<br/>strategy, proof-of-work ideas]
  I --> J[Tracker record and<br/>portfolio learning]
```

## ⚡ The gist

- What it is: an operating system for job applications. It treats an application as a controlled selection problem, not a writing task.
- What I built: a pipeline that triages the opportunity, reframes verified experience for the specific role, and builds a tailored one-page resume that I review before anything is sent.
- The hard part: making it personal enough that a recruiter sees the fit, while controlled enough that it never becomes a keyword-stuffed, near-cloned, AI-written resume.

## 🔍 The detail

### The problem

- A generic resume asks a recruiter to infer relevance. An unconstrained AI rewrite creates the opposite risk: it can sound tailored while quietly changing scope, metrics, ownership, or the real story of my experience.
- The answer is not one giant prompt. It is a set of explicit gates and decision rights that hold the line where an AI can do reputational damage.

### The operating model

- **Verified master profile** — the facts, dates, metrics, and work examples. It keeps the evidence base stable, so old resumes are never allowed to contaminate a new application.
- **Role lenses** — what should lead for a specific role family, so the same truthful background can be reframed without becoming inconsistent.
- **Build first, review after.** An earlier version made me approve three summary drafts before building anything. It was slow, so I removed it: the system now builds, and I review only the lines that changed before anything is sent.
- **Fewer rules, not more.** The first version grew to 47 hard rules and an agent loop that used 3 to 9 million tokens per resume. I cut it to one AI call plus a script: about 25,000 tokens and under a minute per resume.
- **Deterministic builder and QA** — one-page DOCX/PDF output with source tracing, a content lint, and a visual page check, so every result is readable, ATS-safe, traceable, and genuinely one page.
- **Tracker and dependency engine** — what to research, produce, and learn from each application, so the system does not do expensive work by default but still keeps a record that improves over time.

### The rules that matter most

- Never fabricate; build fresh from the master profile.
- Stop weak-fit applications at the honest-no threshold unless I override.
- Mirror job-description language only when it means the same real work.
- Review every changed line before anything is sent.
- Do not distort formatting to force a one-page result.
- Draft outreach, but never send it.

### What it adds up to

- The workflow turns an application from a one-off writing task into a repeatable operating process: triage the opportunity, surface the genuine objection, decide the research depth, build the tailored one-page resume, and preserve the result and outcome in one place.
- The lesson I took from it: the complex version looked rigorous, but it cost more and helped less. The simple version is cheaper, faster, and easier to trust.
