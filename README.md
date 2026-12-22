# Medha Patil — Portfolio

React / TypeScript portfolio with a responsive creative robotics-studio design, animated portrait and robotics-event photo carousel, interactive navigation experiment, grouped project cards, searchable technology tags, scroll-aware navigation, keyboard-friendly image galleries, project filters, and the original resume and project media.

## Interactive navigation lab

Choose a goal on the grid or switch to obstacle-editing mode to draw walls. Compare A* and Dijkstra, optionally display explored cells, and run the mission to watch the robot follow its computed route. Use arrow keys to move between grid cells and Enter or Space to edit them. Reset restores the original scenario.

The lab is a standalone browser-based grid simulation inspired by the ROS 2 navigation project, not a live ROS 2 connection.

## Run locally (Windows PowerShell)

Open a terminal in the folder with `package.json`.

```powershell
npm.cmd ci
npm.cmd start
```

Open http://localhost:3000. Use Ctrl+C to stop the server.

For a production build:

```powershell
npm.cmd run build
```

For automated tests:

```powershell
npm.cmd test -- --watchAll=false
```

The original EmailJS contact form uses the existing Vercel environment variables
`REACT_APP_EMAILJS_SERVICE_ID`, `REACT_APP_EMAILJS_TEMPLATE_ID`, and
`REACT_APP_EMAILJS_PUBLIC_KEY`. Set these on Vercel (or in a local untracked `.env.local` for testing). In the EmailJS template, keep the recipient fixed to Medha's inbox, with the sender's email (`{{email}}`) in Reply-To and `{{name}}`, `{{email}}`, and `{{message}}` in the message content. No recipient email address is included in the contact section. Redeploy after changing the Vercel environment variables. The contact form shows success only after EmailJS accepts the request; on failure it retains the message and offers LinkedIn. Verify actual receipt with a test submission after deploying.

The original template license is retained in LICENSE.
