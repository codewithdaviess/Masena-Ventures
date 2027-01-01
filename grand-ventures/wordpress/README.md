# WordPress reviews

1. In WordPress, install and activate [`masena-reviews.php`](./masena-reviews.php)
   as a plugin.
2. Create a WordPress Application Password for the account that will moderate
   reviews. That account needs the `edit_posts` capability.
3. Set `WORDPRESS_URL`, `WORDPRESS_USERNAME`, and
   `WORDPRESS_APPLICATION_PASSWORD` in the Next.js server environment.
4. Open **Tools → Import reviews**, upload [`seed-reviews.json`](./seed-reviews.json),
   and click **Import reviews**. The seed records are already marked approved.

## Review fields

- **Title**: review title
- **Content**: review text
- **Author**: reviewer name
- **Rating**: 1–5
- **Activity slug**: use `victoria-falls-guided-walking-tour` for Victoria Falls
  guide reviews or `site` for general Masena testimonials
- **Review status**: `approved`, `pending`, or `rejected`
- **Reviewer email**, **experience date**, and **submitted at**: optional metadata

New reviews submitted on the website are created as WordPress drafts with
`Review status = pending`. After moderation, publish the draft and change its
review status to `approved`. The site API only returns approved reviews.

The application prefers WordPress when the three WordPress environment
variables are present. If they are absent, it continues using the existing
Supabase review store.
