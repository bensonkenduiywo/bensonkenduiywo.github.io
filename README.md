# Benson Kenduiywo — personal website

This is a simple **Jekyll** website that GitHub Pages builds for you automatically.
You never need to touch HTML to keep it up to date: almost everything lives in
plain-text lists in the **`_data`** folder.

---

## 1. Where everything lives (cheat sheet)

| I want to…                              | Open this file                    |
|-----------------------------------------|-----------------------------------|
| Change my bio on the Home page          | `_includes/bio.md`                |
| Change my name, title, email, links     | `_config.yml`                     |
| Add a Google Scholar link               | `_config.yml` → `google_scholar:` |
| Add a news item                         | `_data/news.yml`                  |
| Add a publication                       | `_data/publications.yml`          |
| Add or edit a project                   | `_data/projects.yml`              |
| Edit research themes                    | `_data/themes.yml`                |
| Edit teaching / mentoring               | `_data/teaching.yml`              |
| Edit jobs (experience)                  | `_data/experience.yml`            |
| Edit education or awards                | `_data/education.yml`, `_data/awards.yml` |
| Replace my profile photo                | `assets/img/` (see section 4)     |
| Upload or replace my CV PDF             | `assets/files/` (see section 5)   |
| Change colours                          | `assets/css/main.css` (top block) |
| Add/remove/rename a menu tab            | `_config.yml` → `navigation:`     |

**Golden rules for `.yml` files**
- Indentation matters: use **spaces, never tabs**, and copy the spacing of the entry above.
- Each item starts with `- ` (dash + space).
- If a value contains a colon `:`, wrap it in quotes: `title: "Climate risk: a review"`.
- Save the file, push it to GitHub, and the site updates in 1–2 minutes.

---

## 2. Add a news item

Open `_data/news.yml`, copy one item and paste it **at the top**:

```yaml
- date: 2027-01-20
  text: Gave a talk on GeoAI for crop mapping at [Event name](https://example.org).
```

The Home page shows the 5 newest items; the News page shows all of them.

## 3. Add a publication

Open `_data/publications.yml`, copy an existing entry and paste it under the right section:

```yaml
- title: "Title of the paper"
  authors: "Surname, A., Kenduiywo, B., Surname, C."
  venue: "Journal name 12(3), 45–67"
  year: 2027
  category: journal        # journal | review | conference | report | data | thesis
  doi: "10.xxxx/xxxxx"     # just the DOI, no https://
  # pdf: "/assets/files/paper.pdf"   (optional)
  # code: "https://github.com/..."   (optional)
  # status: "Under review"           (optional)
  # note: "Best paper award"         (optional)
```

- Write your own name exactly as **`Kenduiywo, B.`** so it appears in bold.
- Entries are sorted by year automatically, so the order in the file does not matter.
- When a paper under review is published: change `category: review` to `category: journal`,
  delete the `status:` line and add the `doi:`.

## 4. Replace the profile photo

1. Save a square photo (e.g. 600×600 px) as `assets/img/profile.jpg`.
2. In `_config.yml`, change `photo:` to `"/assets/img/profile.jpg"`.

To use a photo banner instead of the contour-line drawing, save a wide image as
`assets/img/banner.jpg`, then in `assets/css/main.css` find `banner.svg` and change it to `banner.jpg`.

## 5. Add or update your CV PDF

1. Save your CV as **`Benson_Kenduiywo_CV.pdf`**.
2. Put it in the `assets/files/` folder (replace the old one if there is one).
3. Push. The **Download full CV** button on the CV page appears automatically.
   (Until the file exists, the CV page shows "available on request" instead.)

---

## 6. Publish the site on GitHub Pages (first time)

1. Create a free account at <https://github.com> (username: e.g. `bensonkenduiywo`).
2. Click **New repository**. Name it exactly **`bensonkenduiywo.github.io`**
   (your username + `.github.io`). Make it **Public**.
3. Click **uploading an existing file**, drag in **all files and folders** of this
   website folder (not the folder itself), and click **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment* choose
   **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. After 1–2 minutes the site is live at `https://bensonkenduiywo.github.io`.

If your username is different, also change `url:` in `_config.yml` to match.

## 7. Update the site afterwards

**Easiest (in the browser):** open the repository on github.com, click the file
(e.g. `_data/news.yml`), click the ✏️ pencil icon, edit, then click
**Commit changes**. That's it.

**With GitHub Desktop (optional):** install GitHub Desktop, clone the repository,
edit files on your computer, then click **Commit** and **Push origin**.

To check that a build worked, open the **Actions** tab of the repository: a green
tick means the site is updated; a red cross usually means a spacing or quote
mistake in a `.yml` file (the error message names the file and line).

## 8. Use a custom domain later (e.g. bensonkenduiywo.com)

1. Buy the domain from any registrar.
2. In the repository: **Settings → Pages → Custom domain**, type the domain and save.
3. At your registrar, add the DNS records GitHub shows you (four `A` records and a `CNAME` for `www`).
4. Tick **Enforce HTTPS** once it becomes available.
5. In `_config.yml`, change `url:` to your new domain.

---

## 9. Preview on your own computer (optional, for advanced use)

Install Ruby, then in this folder run:

```
gem install bundler
bundle install
bundle exec jekyll serve
```

and open <http://localhost:4000>. You do not need this to publish: GitHub builds the site for you.

## Folder map

```
_config.yml            Site settings, links and menu tabs
_data/                 ← The lists you edit (news, publications, projects…)
_includes/bio.md       ← Your Home-page bio
_includes/*.html       Small reusable building blocks (no need to edit)
_layouts/              Page templates (no need to edit)
assets/css/main.css    Colours and design
assets/img/            Photo, banner, favicon
assets/files/          Your CV PDF and any paper PDFs
index.html, publications.html, projects.html, teaching.html, news.html, cv.html
                       The pages (they read from _data automatically)
```
