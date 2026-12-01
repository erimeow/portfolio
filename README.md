# Renier’s portfolio

## Open the site

Open PowerShell in this folder. Run `npm.cmd run dev` and open the Local address. On a fresh copy, run `npm.cmd ci` first. Use `npm.cmd run build` to check the production build.

## How the page fits together

`index.html` provides the root. `src/main.jsx` puts App in that root and loads the CSS. `src/App.jsx` places the navigation, six sections and footer in order.

| Section in src/sections | Edit its content here |
| --- | --- |
| Hero.jsx | In `src/data/profile.js`, change name, greeting, role, introduction or photo. |
| About.jsx | Edit the sentences in the about list in `profile.js`. |
| Skills.jsx | In `src/data/skills.js`, add or remove a quoted skill in the list. Each entry appears as one bullet. |
| Projects.jsx | Edit `src/data/projects.js`. One entry represents one project. |
| Experience.jsx | Edit education in `src/data/experience.js`. Copy an existing entry to add another school, job or attendance certificate. Put new certificate JPG images in public/certificates/ and match the filename in the file field. |
| Contact.jsx | Fill in email, github or linkedin in `profile.js`. Use a plain email address and full profile URLs. For otherLinks, use entries with label and url. |

### Add a project

Open `src/data/projects.js`. Put an entry like this inside the empty square brackets. Replace the bracketed text with real details before saving. Separate multiple entries with a comma. Give each project a different id.

```js
{
  id: 'my-first-project',
  title: '[Your project title]',
  description: '[What you built and your part in it]',
  status: '[Current development status]',
  technologies: [],
  screenshot: '',
  imageAlt: '',
  github: '',
  demo: '',
}
```

For a screenshot, put your image in `public/images/projects/`. Set screenshot to `'/images/projects/your-file.jpg'`. Describe what it shows in imageAlt. Blank links stay hidden.

### Replace the portrait

Put your picture in `public/images/profile/`. In `src/data/profile.js`, change photo to `'/images/profile/your-file.jpg'`, matching the exact filename. A blank photo shows your initials.

### Where the design lives

`src/styles/variables.css` holds colors and fonts. `global.css` controls spacing, links and the main layout. `responsive.css` changes the layout on smaller screens.

In `src/components/`, Navbar handles links and the current section, SectionHeading styles headings through its h2 element, ProjectCard displays one project, and Footer links back to the top.

**Your turn:** Edit one sentence in the about list and save. Find it under About me in the browser.
