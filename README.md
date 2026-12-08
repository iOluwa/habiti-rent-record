# Habiti Verified Rent Record: early-adopter site

A free, static website for testing the Rent Record MVP with early users.

| File | What it is |
|---|---|
| `index.html` | Landing page: the value for employees and employers, a rent-relief calculator, pilot sign-up buttons |
| `app.html` | The demo: Employee → Reviewer → Employer → Check a code, with a step guide and a 2-tap feedback card |
| `config.js` | **The only file you edit**: your form links and analytics key |
| `analytics.js` | Anonymous usage tracking (PostHog) and channel tags |
| `styles.css` | Shared look |

The demo saves only in each visitor's own browser (localStorage). No personal data is sent anywhere,
so plain GitHub Pages hosting is enough. Visitors are told to use made-up details.

---

## Put it online for free (about 20 minutes, no coding)

### 1. Create a GitHub account
Go to github.com and sign up. Choose a username you are happy to show: it appears in the free web address.

### 2. Create the repository
1. Click **+** (top right) → **New repository**.
2. Name: `habiti-rent-record`. Set it to **Public** (free GitHub Pages needs a public repository; there is nothing secret in these files).
3. Click **Create repository**.

### 3. Upload the files
1. On the new repository's page, click **uploading an existing file**.
2. Drag in the five files: `index.html`, `app.html`, `config.js`, `analytics.js`, `styles.css`
   (you can add `README.md` and `VALIDATION_PLAN.md` too, but they are not needed for the site).
3. Click **Commit changes**.

### 4. Switch on GitHub Pages
1. In the repository, open **Settings** → **Pages** (left menu).
2. Under **Build and deployment**, Source: **Deploy from a branch**. Branch: **main**, folder **/ (root)**. Click **Save**.
3. Wait 1 to 2 minutes and refresh. The address appears at the top, like
   `https://YOUR-USERNAME.github.io/habiti-rent-record/`

That is the link you share. Every time you change a file on GitHub, the site updates within a minute or two.

### 5. Create the three sign-up forms (Google Forms)
Make three forms, then paste each form's **Send → link** into `config.js`
(on GitHub, open `config.js`, click the pencil icon, paste between the quotes, **Commit changes**).

**`employerFormUrl`: Pilot it at my company (HR, payroll, finance)**
- Name, role, company, work email or phone
- Number of staff (under 50 / 50–200 / 200–1,000 / over 1,000)
- How do you handle rent relief claims today? (not yet / we collect documents ourselves / outsourced / other)
- What is hardest about it today? (free text)
- Would you pilot Habiti with some of your staff in the next month? (yes / maybe / no)
- Who should pay for verification, and what would be fair per verified employee per year? (free text)
- Consent: "I agree Habiti may contact me about this pilot and store these answers for that purpose."

**`employeeFormUrl`: Join as an employee**
- Name, phone or email, employer, area you rent in
- Annual rent band
- Which do you have today? (signed tenancy agreement / receipt or transfer / neither)
- Has your employer asked for rent documents yet? (yes / no / not sure)
- Can we interview you for 15 minutes? (yes / no)
- Same consent line as above

**`feedbackFormUrl`: Tell us more (2 min)**
- What was confusing or missing?
- Would you trust Habiti with your real tenancy documents? Why or why not?
- What would make you recommend it to your HR team or colleagues?

If you leave a form link empty, the button falls back to `contactEmail`, or shows "Sign-up opens soon".

### 6. Turn on usage analytics (PostHog, free)
1. Sign up at posthog.com, choose **EU Cloud**.
2. Create a project and copy the **Project API key** (starts with `phc_`).
3. Paste it into `posthogKey` in `config.js` and commit.

Events you will see: `landing_view`, `calc_used`, `demo_start_click`, `view_submit`, `sample_filled`,
`submitted`, `nin_check`, `issued`, `rejected`, `csv_copied`, `code_checked`, `demo_completed`,
`feedback_answer` (role, would_use), `cta_click` (which form, from where).
In PostHog, build one **Funnel**: `landing_view → view_submit → submitted → issued → demo_completed → cta_click`.

### 7. Tag every link you share by channel
Add `?src=` to the link so you can see which channel brings users who finish the demo and sign up:

- `…/habiti-rent-record/?src=survey` (your survey respondents)
- `…/?src=lbs` (classmates and alumni)
- `…/?src=linkedin`
- `…/?src=hr-companyname` (a company's HR sharing it with staff)

### Optional: your own domain
Buy a domain (for example from Namecheap, or a `.ng` registrar), then in **Settings → Pages → Custom domain**
enter it and follow GitHub's DNS instructions. Not needed for the test.

---

## Try it on your own computer
Double-click `index.html` to open it in a browser. Everything works offline except fonts and analytics.

## When this is no longer a demo
Do not collect real NINs or documents on this setup. See `VALIDATION_PLAN.md`, "Phase 2", for the stack to use once an employer commits to a real pilot.
