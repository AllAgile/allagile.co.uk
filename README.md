# allagile.co.uk

The website of All Agile Limited. It is plain HTML with no build step, hosted on GitHub Pages: anything merged to `master` goes live at https://allagile.co.uk within a minute or two.

## Editing a page

Each page is an `index.html` in its own folder, so `/services/coaching/` is `services/coaching/index.html`. Open the file on GitHub, click the pencil icon, change the text between the tags, and commit.

| Page | File |
| --- | --- |
| Home | `index.html` |
| Services overview | `services/index.html` |
| Governed AI, Coaching, Delivery leadership, Scrum Master | `services/<name>/index.html` |
| Workshops and training | `workshops/index.html` |
| Scrum Builders (and its team board) | `scrumbuilders/index.html`, `scrumbuilders/board/index.html` |
| About | `about/index.html` |
| Contact (form goes through Web3Forms) | `contact/index.html` |
| Insights (hidden placeholder for blog posts) | `insights/index.html`, template in `insights/_post-template/` |
| Policies | `policies/<name>/index.html` |

Each page starts with a `<title>` and a `<meta name="description">`; these show in search results and link previews, so update them if a page's subject changes.

## Shared parts

The menu and footer are copied into every page, between the comments `Header and menu` and `Footer`. If you change one, change it in every page (GitHub's search for the text you are replacing finds them all).

- `libs/site.css`: colours, fonts and layout
- `libs/site.js`: mobile menu behaviour
- `libs/consent.js`: Google Analytics and Hotjar, loaded only after a visitor clicks "Allow cookies"; also runs the footer "Cookie settings" link

## Client logos

The footer has a hidden "Worked with" row. The comment above it explains how to add approved logos to `img/clients/` and switch it on.

## Adding a page

Copy an existing page's folder, edit its title, description, canonical URL and content, and add the new address to `sitemap.xml`.
