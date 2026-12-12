# User Directory

A small web app that shows a list of users. You can search them by name, email or city and sort them by name.

## Live demo

https://KananGuliyev06.github.io/user-directory/

## Run locally

1. Install dependencies: `npm install`
2. Run tests: `npm test`
3. Check code style: `npm run lint`
4. Format code: `npm run format`
5. To open the app, use the Live Server extension in VS Code on `index.html`.

## SDLC

- **Requirements:** 3 user stories with acceptance criteria written as GitHub Issues (search, sort, empty message).
- **Design:** simple one-page layout with a search box, a sort dropdown and a grid of user cards.
- **Implementation:** HTML, CSS and JavaScript. Sorting was built on the `feat/sorting` branch and merged with a pull request.
- **Testing:** 4 unit tests for `js/filter.js` using `node:test`.
- **Deployment:** GitHub Pages.
- **Maintenance:** ESLint, Prettier and a GitHub Actions workflow that runs lint and tests on every push.

## Reflection

**Which SDLC phase was the hardest for me, and why?**

The hardest phase for me was Deployment. My page worked in VS Code, but after
pushing, the live site showed no user cards. I had never used browser DevTools,
so I had to learn to read console errors. The problem was that my script was
not loaded as a module and one file was empty. It taught me to always test the
live link, not only my local version.