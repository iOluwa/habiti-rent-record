# Habiti Rent Record: early-adopter validation plan (6 weeks, 50+ users)

**The question to answer:** will employers accept a third-party verified rent record in payroll,
and will employees go through verification to get their rent relief? And who pays?

A website alone will not answer that. The site is the prop; the validation happens in the
conversations and the behaviour you measure around it.

## What I would do differently from "launch a website and share the link"

1. **Lead with the employer, not the public.** Employees cannot use the record unless their
   employer's payroll accepts it. HR and payroll are the gate and the likely payer, so most of
   your effort in weeks 2 to 3 goes to them.
2. **Test the real distribution channel.** In practice employees will hear about this from HR.
   Get one company's HR to send the demo link to its staff, and compare that cohort with cold traffic.
3. **Watch before you broadcast.** Sit with 5 people (in person or on a video call) while they
   use the demo and think aloud. Fix what confuses them before the wider push.
4. **Count commitments, not compliments.** "Would you use it?" is cheap. A pilot sign-up naming
   the company, an introduction to the payroll lead, or a written intent to pilot is the evidence.
5. **Decide pass/fail before you start** (below), so the capstone conclusion is honest either way.
6. **Tag every link with `?src=`** so you know which channel works, not just how many came.
7. **Do not build the real backend yet.** Real documents and NINs come only after an employer
   commits (Phase 2). Building it earlier is cost without evidence.

## Success criteria (set now, check in week 6)

| Signal | Target | Where to see it |
|---|---|---|
| People who finish all 4 demo steps | 50+ | PostHog `demo_completed` |
| Demo starters who submit a tenancy | 60%+ | `view_submit` → `submitted` |
| Finishers answering "Yes, now" to "Would you use this for real?" | 30%+ | `feedback_answer` |
| Employee pilot sign-ups that name their employer | 15+ | Employee form |
| HR, payroll or finance sign-ups from different companies | 5+ | Employer form |
| Employers agreeing to a real pilot (named payroll cycle or letter of intent) | 1–2 | Your notes |
| Moderated interviews | 12+ (7 employees, 5 HR/finance) | Your notes |
| A price someone would pay, and who | 3+ employers name one | Employer form, interviews |

Compare the price answers with the assumptions in your financial model (v3, Dec 2026).

## Week by week

| Week | Focus | Actions |
|---|---|---|
| 0 (now) | Go live | Deploy (README steps 1–7). Test on 3 friends' phones. Fix anything broken. |
| 1 | Warm employees | Message the willing respondents from your survey call list (`Survey Responses/Habiti call list - willing respondents.xlsx`) with `?src=survey`. Run 5 watched sessions. Fix the top 3 confusions. |
| 2 | Employers | List 20 HR, payroll or finance contacts (LBS classmates and alumni first, then LinkedIn). Book 20-minute calls, demo it live, ask for a pilot. Links `?src=lbs`, `?src=linkedin`. |
| 3 | Employer-led cohort | Ask 1–2 friendly HR leads to share the demo with their staff (`?src=hr-company`). |
| 4 | Fix and widen | Read the PostHog funnel; fix the biggest drop-off. Post on LinkedIn and in HR or payroll groups. |
| 5 | Close commitments | Go back to every "maybe" employer. Ask for a named payroll cycle or a short letter of intent. |
| 6 | Synthesise | Score against the table above. Pull quotes, funnel numbers and price signals into the capstone report. |

## Interview prompts

**Employees (15 min, after they try the demo)**
1. Have you claimed rent relief this year? What happened when you tried?
2. What documents do you actually have for your current flat?
3. Which part of the demo would you hesitate on with your real details? Why?
4. Would you rather your employer or a separate company checked your documents?
5. If this cost you something, what would feel fair?

**HR, payroll or finance (20 min)**
1. How many staff have asked about rent relief? How are you handling it now?
2. Who checks the tenancy documents today, and how long does it take?
3. What would make you trust a record you did not check yourselves?
4. What would you need from us to run a pilot in the next payroll cycle?
5. Who would sign off on paying for this, and roughly what is it worth per employee?
6. Can you introduce me to the person who would run the pilot?

## Phase 2: when an employer commits (real documents, small closed pilot)

Keep the same front end and add a proper backend:

- **Supabase** (free tier): database, email sign-in for employees, HR and reviewer, and a
  private file store for documents, with row-level security so each employer sees only its own verified records.
- **Hosting**: GitHub Pages can stay, or move to Cloudflare Pages or Vercel (both free, and allow a private repository).
- **Identity**: replace the simulated NIN check with a licensed Nigerian identity-verification provider, or check it manually during the pilot.
- **Data protection (Nigeria Data Protection Act 2023)**: a clear privacy notice and consent,
  a data processing agreement with each pilot employer, a retention period for documents,
  and a check on whether Habiti must register with the Nigeria Data Protection Commission.
- **Run it as a concierge**: you review every submission by hand. Automate only what the pilot proves people need.
