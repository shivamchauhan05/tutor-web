# Thinkly Tutor

Thinkly Tutor is a Next.js site for one-to-one online tutoring. Visitors can browse classes, subjects and region guides, view tutor profiles and prepare a trial enquiry.

## Run locally

Use Node.js 20.9 or newer.

```bash
npm ci
npm run dev
```

Open [the development site](http://localhost:3000).

## Configure the site

Set these variables in `.env.local` for local development or in the hosting environment before a production build.

| Variable | What it configures |
| --- | --- |
| `SITE_URL` | The public base URL used for the sitemap and canonical links. |
| `THINKLY_CONTACT_EMAIL` | The inbox for trial and tuition enquiries. Defaults to `thinklytutor@gmail.com`. The form prepares an email draft for the visitor. |
| `THINKLY_STUDENT_PORTAL_URL` | The optional HTTPS URL of the student portal. When unset, the login page directs families to their tutor’s lesson link and the contact page. |
| `THINKLY_BLOG_API_URL` | Base URL of the ThinklyEdu blog API. Defaults to `http://localhost:5000` in development and the hosted Thinkly API in production. |

In the ThinklyEdu admin editor, select **Thinkly Tutor** under **Publishing websites** and enable **Published** to display an article on `/blog`.

## Verify

```bash
npm run lint
npm run build
```
