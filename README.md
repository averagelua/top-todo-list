# Todo List

A simple todo list app with projects, built with vanilla JavaScript, HTML, and CSS.

## About

This project is an assignment from [The Odin Project](https://www.theodinproject.com/) curriculum. It's a basic todo list app where you can organize your tasks into separate projects.

Each todo has a title, description, due date, and priority (normal, important, or critical), plus an optional checklist for smaller steps. Your projects are saved in the browser's localStorage, so they persist across sessions.

## Process
I began by designing the app in Figma where I laid out all the necessary UI components and design features before coding. Then, I created a UML diagram in Draw.io to plan out the app's architecture. Next, I set up the project repository with a webpack build system and some npm scripts. With that, I started on the website layout with HTML and CSS, and once the layout was complete, I moved on to implementing the app's features using vanilla JavaScript.

One challenge along the way was figuring out how to serialize and deserialize project objects so they could be saved to localStorage. It took a fair amount of debugging, but by reading through the MDN docs and other online resources, I eventually got it working.

## Tools/Libraries

- [Webpack](https://webpack.js.org/) for bundling and the dev server
- [date-fns](https://date-fns.org/) for friendly date formatting
- [Figma](https://www.figma.com/) for the visual design
- [Draw.io](https://www.drawio.com/) for the UML diagram

## Project Structure

```
├── design/    # UML diagram
├── src/
│   ├── model/     # Data classes (projects, todos, checklists)
│   ├── view/      # Code that builds and updates the page
│   ├── service/   # Managing projects
|   ├── util/      # Container for shared functions
│   ├── assets/    # Icons and fonts
│   ├── index.html
│   ├── index.js
│   └── styles.css
└── webpack.*.js   # Build configuration
```

## Quick Start

You'll need [Node.js](https://nodejs.org/) installed.

```bash
# Clone the repository
git clone https://github.com/averagelua/top-todo-list.git
cd top-todo-list

# Install dependencies
npm install

# Start the dev server
npm run dev
```

To create a production build, run `npm run build`. The output will be in the `dist` folder.
