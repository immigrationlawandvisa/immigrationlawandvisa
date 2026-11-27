# immigrationlawandvisa.com

Website of Immigration Law and Visa, LLP. Static site built with [Astro](https://astro.build), hosted on Netlify.

## Editing

**In the browser (office staff):** go to https://www.immigrationlawandvisa.com/admin and sign in with GitHub.
You can edit the team bios (add, remove, reorder people, change photos) and the phone number and address.
Saving publishes the change in about a minute.

**On your computer:**

```sh
npm install
npm run dev            # preview at http://localhost:4321
npx decap-server       # optional, in a second terminal: use the editor at localhost:4321/admin without signing in
```

Then commit and push to `main`; Netlify rebuilds automatically.

## Where things are

| What | File |
|---|---|
| Team bios | `src/content/team/*.md` (one file per person) |
| Phone and address | `src/data/site.json` |
| Page text (Home, Services, Visas, Contact) | `src/html/*.html` |
| Header, menu, footer | `src/layouts/Base.astro` |
| Photos and images | `public/img/` |
| Styles | `public/css/style.css` |

## Contact form

Submissions go to Netlify Forms (form name `contact`). Email notifications to contact@immigrationlawandvisa.com
are set in Netlify → Site configuration → Forms → Form notifications. All submissions are also listed in the Netlify dashboard.
