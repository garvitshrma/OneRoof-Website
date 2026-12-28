import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'
import { DOWNLOAD_URL, RELEASES_URL } from '../links.js'

const RELEASES = [
  {
    version: '1.3',
    when: 'Coming soon',
    upcoming: true,
    headline: 'Use oneroof from Claude, Cursor and Claude Code',
    groups: [
      {
        title: 'New',
        items: [
          'AI editors can use oneroof: ask Claude, Cursor or Claude Code to list your projects, check their status, put a project online, roll back or add a key.',
          'One-click setup for each editor in Settings. oneroof finds Claude Code even when it came with the VS Code extension, and adds itself to Claude and Cursor while keeping your other servers.',
          'Anything an editor wants to change online asks you first, with Allow and Deny. Key values are never shown to the editor.',
          'When a step fails, editors are told what went wrong and what to do next, like signing in again or checking the build log.',
          'A Quit button in the quick tab.'
        ]
      },
      {
        title: 'Improved',
        items: [
          'Signing in to GitHub and Vercel opens in your own browser, where you’re usually signed in already, so it’s one click. oneroof comes back to the front when you’re done.',
          'Render: create a key in your browser and just copy it. oneroof picks it up, checks it, stores it encrypted and clears it from your clipboard.',
          'oneroof no longer looks signed out when the internet blinks. It only asks you to sign in again when a service really refuses.',
          'Clearer GitHub errors, so a busy GitHub isn’t mistaken for a sign-in problem.',
          'The oneroof logo on sign-in windows, instead of Electron’s.'
        ]
      }
    ]
  },
  {
    version: '1.2.1',
    when: 'December 2026',
    headline: 'A quick fix',
    groups: [
      {
        title: 'Fixed',
        items: ['Putting a website online with Vercel failed in the installed app. It works again.']
      }
    ]
  },
  {
    version: '1.2',
    when: 'December 2026',
    headline: 'Calmer, quicker, and always one shortcut away',
    groups: [
      {
        title: 'New',
        items: [
          'First-run setup: connect your accounts, pick a folder, and oneroof lays out every block and puts it online by itself.',
          'One canvas per project, with tabs along the top and a Projects panel with search. Projects that shared a canvas are split up automatically.',
          'Project frames show each project’s name, whether it’s online, and its own Put it online button.',
          'Put it online: one checklist that saves, deploys, sends keys and connects the website to the backend, skipping whatever is already done.',
          'The quick tab: Ctrl+Shift+O or a pill at the top of the screen. Save and update any project, see live status and errors, ask the AI, roll back, or add a key without opening oneroof.',
          'Roll back the website or backend to the previous working version.',
          'A light theme, alongside dark, or matching Windows.',
          'Already online? oneroof finds your existing Vercel project and Render service for the repo and keeps using them, at the same address.'
        ]
      },
      {
        title: 'Improved',
        items: [
          'A new dark look, with no window title bar.',
          'oneroof keeps running in the system tray when you close its window.',
          'The canvas follows along: it moves to each block as it’s created or working.',
          'Desktop and mobile apps are recognised and kept on GitHub only, instead of being sent to a web host.',
          'oneroof’s own confirm dialogs and its own icon everywhere: taskbar, tray and installer.',
          'A proper setup wizard, sharp on high-DPI screens, featuring a watercolour cottage by the artist Jennifer.'
        ]
      }
    ]
  },
  {
    version: '1.1',
    when: 'December 2026',
    headline: 'Backends, keys and an AI that asks first',
    groups: [
      {
        title: 'New',
        items: [
          'Render block: run your backend on Render’s free plan.',
          'Connect the website to the backend with a line, by address setting or /api shortcut.',
          'Secrets block: see the keys in your .env and send them to Vercel or Render, with warnings for keys that would be public.',
          'AI planning with four permission modes, drawing its plan on the canvas before anything runs.',
          'Commit messages for your saves.'
        ]
      }
    ]
  },
  {
    version: '1.0',
    when: 'December 2026',
    headline: 'The first version',
    groups: [
      {
        title: 'New',
        items: [
          'The canvas, with Code, GitHub and Vercel blocks.',
          'Create a repo and save your code to GitHub without git or a terminal.',
          'Put your website online on Vercel, with live build status.',
          'Undo and redo for everything on the canvas.'
        ]
      }
    ]
  }
]

export default function ChangelogPage() {
  return (
    <>
      <Nav home={false} />
      <main className="doc-page log-page">
        <header className="doc-hero">
          <h1>Changelog</h1>
          <p>
            What changed in each version. Every installer is on the{' '}
            <a href={RELEASES_URL}>releases page</a>.
          </p>
        </header>
        <ol className="log-list">
          {RELEASES.map((r) => (
            <li key={r.version} className={`log-item${r.upcoming ? ' is-upcoming' : ''}`}>
              <div className="log-meta">
                <span className="log-version">{r.version}</span>
                <span className="log-when">{r.when}</span>
              </div>
              <div className="log-body">
                <h2>{r.headline}</h2>
                {r.groups.map((g) => (
                  <div key={g.title} className="log-group">
                    <h3>{g.title}</h3>
                    <ul>
                      {g.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                {!r.upcoming && r.version === '1.2.1' && (
                  <a className="btn btn-primary log-download" href={DOWNLOAD_URL}>
                    Download the latest
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </main>
      <Footer home={false} />
    </>
  )
}
