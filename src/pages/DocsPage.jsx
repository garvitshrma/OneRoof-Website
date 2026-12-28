import { useEffect, useState } from 'react'
import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'
import { DOWNLOAD_URL, RELEASES_URL } from '../links.js'

// Small helpers so the content below reads like a document
const K = ({ children }) => <kbd className="doc-kbd">{children}</kbd>
const Note = ({ children }) => <p className="doc-note">{children}</p>

const SECTIONS = [
  {
    id: 'start',
    title: 'Getting started',
    body: (
      <>
        <p>
          oneroof is a desktop app for Windows 10 and 11. It takes a project folder on your computer
          and puts it online: the code on GitHub, the website on Vercel and the backend on Render.
          You use your own free accounts on each, so everything stays yours.
        </p>
        <ol className="doc-steps">
          <li>
            <strong>Download and install.</strong> Get{' '}
            <a href={DOWNLOAD_URL}>OneRoof-Setup.exe</a> and run it. oneroof isn&apos;t code-signed
            yet, so Windows may say it protected your PC: click <b>More info</b>, then{' '}
            <b>Run anyway</b>.
          </li>
          <li>
            <strong>Connect your accounts.</strong> The first time oneroof opens, it walks you
            through it. GitHub is needed. Vercel is for websites and Render for backends; connect
            the ones you&apos;ll use. You sign in on each service&apos;s own page.
          </li>
          <li>
            <strong>Pick your project folder.</strong> The one your editor or AI tool has open.
            oneroof looks inside and tells you what it found, like a Vite website, a Node backend in{' '}
            <code>backend/</code> or the keys in your <code>.env</code>.
          </li>
          <li>
            <strong>Press Put it online.</strong> oneroof lays out the blocks for your project and
            works through every step while you watch. At the end you get your website&apos;s address.
          </li>
        </ol>
        <Note>
          Desktop and mobile apps (Electron, Tauri, Flutter, React Native) don&apos;t run on a web
          host. oneroof recognises them and only keeps them safe on GitHub.
        </Note>
      </>
    )
  },
  {
    id: 'projects',
    title: 'Projects and canvases',
    body: (
      <>
        <p>
          Every project gets its own canvas: an open space where each part of the project is a
          block, and lines show how they connect. Open projects sit as tabs along the top, like a
          browser. The <b>+</b> next to them puts a new folder online.
        </p>
        <p>
          The <b>Projects</b> panel on the left lists all of them, newest first, with search once
          you have a few. From there you can open, rename or delete a canvas. Deleting a canvas only
          removes it from oneroof: your folder, your GitHub repo and your live site stay as they are.
        </p>
        <p>
          Inside a canvas, a project&apos;s blocks sit in a frame showing its name, whether it&apos;s
          online, and its own <b>Put it online</b> button. Drag the frame&apos;s top bar to move the
          whole project.
        </p>
      </>
    )
  },
  {
    id: 'blocks',
    title: 'The blocks',
    body: (
      <>
        <dl className="doc-blocks">
          <div>
            <dt><i className="t-code" />Your code</dt>
            <dd>The folder on your computer. Everything starts here.</dd>
          </div>
          <div>
            <dt><i className="t-github" />GitHub</dt>
            <dd>
              Keeps a safe copy of your code. oneroof creates the repo (private by default), writes a{' '}
              <code>.gitignore</code> so <code>.env</code> and <code>node_modules</code> never get
              uploaded, and saves your changes. You can add a note about what changed.
            </dd>
          </div>
          <div>
            <dt><i className="t-vercel" />Vercel</dt>
            <dd>
              Puts your website online from the GitHub copy. After the first time, every save you make
              updates the website by itself.
            </dd>
          </div>
          <div>
            <dt><i className="t-render" />Render</dt>
            <dd>
              Runs your backend on Render&apos;s free plan. The first time, Render asks you to approve
              it once in your browser; oneroof notices when you have.
            </dd>
          </div>
          <div>
            <dt><i className="t-secrets" />Secrets</dt>
            <dd>
              Shows every key in your <code>.env</code> files and sends them to Vercel or Render.
              Values stay on your computer until you choose to send them.
            </dd>
          </div>
        </dl>
        <p>
          Right-click the canvas, or press <b>Add block</b>, to add one yourself. Drag from a
          block&apos;s right dot to another block to connect them.
        </p>
      </>
    )
  },
  {
    id: 'online',
    title: 'Put it online',
    body: (
      <>
        <p>One button does every step, in order, and shows a checklist as it goes:</p>
        <ol className="doc-list">
          <li>Save your code to GitHub</li>
          <li>Start your backend on Render</li>
          <li>Give your backend its keys</li>
          <li>Put your website online</li>
          <li>Give your website its keys</li>
          <li>Connect your website to your backend</li>
        </ol>
        <p>
          Steps that don&apos;t apply are left out, and steps that are already done are skipped. So
          once a project is online the button says <b>Save and update</b>, and pressing it after a
          change usually just saves your code; Vercel and Render rebuild by themselves. If a step
          fails, the checklist says why, and <b>Try again</b> carries on from that step.
        </p>
      </>
    )
  },
  {
    id: 'backend',
    title: 'Website and backend together',
    body: (
      <>
        <p>
          Draw a line from the Render block to the Vercel block and oneroof tells your website where
          the backend lives. It picks one of two ways by itself:
        </p>
        <ul className="doc-list">
          <li>
            <b>An address setting</b> for sites with a build step (Vite, Next.js, Create React App,
            Astro, SvelteKit, Nuxt, Gatsby), such as <code>VITE_API_URL</code>. Read it in your code
            to reach the backend.
          </li>
          <li>
            <b>An /api shortcut</b> for plain HTML sites: anything your site asks for at{' '}
            <code>/api/…</code> is forwarded to your backend. No CORS setup needed.
          </li>
        </ul>
        <p>You can choose the way yourself in the Vercel block&apos;s Backend section.</p>
      </>
    )
  },
  {
    id: 'keys',
    title: 'Keys and secrets',
    body: (
      <>
        <p>
          Put your keys in a <code>.env</code> file in your project folder, one per line, like{' '}
          <code>STRIPE_KEY=sk_live_…</code>. oneroof never uploads that file to GitHub. The Secrets
          block sends keys straight to Vercel or Render, and the checklist only sends the ones that
          are new or changed.
        </p>
        <p>
          Keys that start with <code>VITE_</code>, <code>NEXT_PUBLIC_</code> or{' '}
          <code>REACT_APP_</code> end up inside your website, where anyone can read them. oneroof
          warns you when a key with one of those names looks like a real secret.
        </p>
      </>
    )
  },
  {
    id: 'quick',
    title: 'The quick tab',
    body: (
      <>
        <p>
          You don&apos;t need oneroof open to use it. Press <K>Ctrl</K>+<K>Shift</K>+<K>O</K> from
          any app, or rest your mouse on the small pill at the top of your screen, and the quick tab
          drops down. Clicking anywhere else or pressing <K>Esc</K> closes it. From it you can:
        </p>
        <ul className="doc-list">
          <li>save and update any project with one button, with an optional note;</li>
          <li>see each project&apos;s live status: building, live, or failed and why;</li>
          <li>ask the AI to do something, and approve its plan right there;</li>
          <li>roll the website or backend back to the previous working version;</li>
          <li>add or change a key, which goes straight into your <code>.env</code> and online.</li>
        </ul>
        <p>
          Closing oneroof&apos;s window keeps it running in the system tray so the shortcut keeps
          working. Quit it from the tray icon. The shortcut, the pill and its little sound can be
          changed in <b>Settings</b>.
        </p>
      </>
    )
  },
  {
    id: 'ai',
    title: 'The AI',
    body: (
      <>
        <p>
          Press <b>AI</b> in the top bar and say what you want, like &ldquo;put this online with a
          backend&rdquo;. The AI draws its plan on the canvas as see-through blocks before anything
          happens. It uses your own key from an OpenAI-compatible provider; Groq has a free tier.
        </p>
        <p>You choose how much it may do by itself:</p>
        <ul className="doc-list">
          <li><b>Plan only</b>: it shows a plan, nothing runs.</li>
          <li><b>Ask first</b>: you approve every plan.</li>
          <li><b>Auto canvas</b>: blocks and lines happen at once; saves, deploys and keys wait for you.</li>
          <li><b>Full auto</b>: everything runs, but deleting keys or making a repo public still asks.</li>
        </ul>
      </>
    )
  },
  {
    id: 'preview',
    title: 'Live preview',
    upcoming: '1.3',
    body: (
      <>
        <p>
          See your site before it goes online. In the quick tab, press the green play button on a
          project. oneroof runs it on your computer and shows it right there, and the page updates
          as its files change, whoever changes them: you, Claude or your editor.
        </p>
        <ul className="doc-list">
          <li><b>Computer view</b> first, shaped like a laptop screen. <b>Phone view</b> is one click away; it scrolls with a swipe, like a real phone.</li>
          <li><b>Keep open</b> keeps the preview on screen while you work in another app.</li>
          <li>Closing the quick tab leaves the project running, so the preview is instant next time. <b>Stop</b> shuts it down.</li>
        </ul>
        <p>
          Websites with a <code>dev</code> script (Vite, Next.js and most others) run that script;
          plain HTML folders get a small built-in server. If the project needs Node.js and your
          computer doesn&apos;t have it, oneroof offers to install its own copy: the official one
          from nodejs.org, checked, with no admin prompt.
        </p>
        <Note>
          The preview only listens on your own computer, and the page runs locked away from
          oneroof and your files. Desktop and phone apps run in their own window, so they
          don&apos;t get a preview.
        </Note>
      </>
    )
  },
  {
    id: 'editors',
    title: 'AI editors',
    upcoming: '1.3',
    body: (
      <>
        <p>
          From oneroof 1.3, Claude, Cursor and Claude Code can use oneroof for you. Ask &ldquo;put
          this project online with oneroof&rdquo; and the editor does it through oneroof, with your
          accounts.
        </p>
        <ol className="doc-steps">
          <li>
            <strong>Turn it on.</strong> In oneroof, open <b>Settings</b> and switch on{' '}
            <b>Let AI editors use oneroof</b>. It&apos;s off until you do.
          </li>
          <li>
            <strong>Add your editor.</strong> Pick Claude, Cursor or Claude Code and press{' '}
            <b>Add</b>. oneroof sets itself up there. Restart Claude or Cursor afterwards; in Claude
            Code, start a new chat.
          </li>
          <li>
            <strong>Ask.</strong> Try &ldquo;list my oneroof projects&rdquo; first. It only reads,
            so nothing changes.
          </li>
        </ol>
        <p>What an editor can do:</p>
        <ul className="doc-list">
          <li><b>List projects</b> and <b>check one</b>, with its latest build and any error.</li>
          <li><b>Put a project online</b>, or update it, with a note about what changed.</li>
          <li><b>Add a new folder</b> and put it online.</li>
          <li><b>Roll back</b> the website or backend.</li>
          <li><b>Add or change a key</b>, without the value ever being shown.</li>
        </ul>
        <Note>
          Anything that changes something online pops up in oneroof with <b>Allow</b> and{' '}
          <b>Deny</b>, and Deny is the default. oneroof only listens on your own computer, needs a
          secret key, and refuses anything sent from a web page.
        </Note>
      </>
    )
  },
  {
    id: 'undo',
    title: 'Undo and rollback',
    body: (
      <>
        <p>
          Any change on the canvas, even a whole AI plan, is undone with <K>Ctrl</K>+<K>Z</K>. Things
          that happened online can&apos;t be undone that way, but they can be rolled back.
        </p>
        <p>
          <b>Roll back</b> in the quick tab puts the previous working version of the website or
          backend back online. On Vercel&apos;s free plan it can go back one version. Your next
          save puts the newest version online again.
        </p>
      </>
    )
  },
  {
    id: 'problems',
    title: 'When something goes wrong',
    body: (
      <dl className="doc-faq">
        <div>
          <dt>Windows says it protected my PC</dt>
          <dd>oneroof isn&apos;t code-signed yet. Click <b>More info</b>, then <b>Run anyway</b>.</dd>
        </div>
        <div>
          <dt>The website says 404 when it calls the backend</dt>
          <dd>
            Check there&apos;s a line from the Render block to the Vercel block, then open the Vercel
            block&apos;s Backend section. For a plain HTML site, choose <b>/api proxy</b> and call{' '}
            <code>/api/…</code> from your page.
          </dd>
        </div>
        <div>
          <dt>Render keeps waiting</dt>
          <dd>
            The first backend needs one approval on Render&apos;s page in your browser. Approve it and
            oneroof picks it up within a few seconds. <b>Stop waiting</b> lets you try again later.
          </dd>
        </div>
        <div>
          <dt>Vercel can&apos;t see my repo</dt>
          <dd>Vercel needs access to your GitHub repos once. The Vercel block shows a button that opens the right page.</dd>
        </div>
        <div>
          <dt>The AI says it hit a limit</dt>
          <dd>Free AI plans allow a set number of requests per minute and per day. Wait, or switch model in the AI&apos;s settings.</dd>
        </div>
        <div>
          <dt>Something else</dt>
          <dd>
            The block that failed shows the error, and a build&apos;s last log lines. The newest
            version is always on the <a href={RELEASES_URL}>releases page</a>.
          </dd>
        </div>
      </dl>
    )
  },
  {
    id: 'privacy',
    title: 'Privacy and safety',
    body: (
      <>
        <p>
          oneroof has no server of its own. It runs on your computer and talks directly to GitHub,
          Vercel, Render and your AI provider. Your tokens and keys are stored encrypted by Windows
          on your computer and only ever sent to the service they belong to.
        </p>
        <p>
          The AI never sees your key values. It can only use oneroof&apos;s own actions, and anything
          that changes something online waits for your approval unless you&apos;ve said otherwise.
        </p>
      </>
    )
  }
]

export default function DocsPage() {
  const [current, setCurrent] = useState(SECTIONS[0].id)

  // Highlight the section you're reading in the side list
  useEffect(() => {
    const seen = new Map()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting)
        const first = SECTIONS.find((s) => seen.get(s.id))
        if (first) setCurrent(first.id)
      },
      { rootMargin: '-90px 0px -60% 0px' }
    )
    for (const s of SECTIONS) {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Nav home={false} />
      <main className="doc-page">
        <header className="doc-hero">
          <h1>oneroof docs</h1>
          <p>Everything you need to put a project online and keep it there. Most of it takes one button.</p>
        </header>
        <div className="doc-layout">
          <nav className="doc-toc" aria-label="On this page">
            {SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`} className={current === s.id ? 'is-on' : ''} aria-current={current === s.id ? 'true' : undefined}>
                {s.title}
                {s.upcoming && <span className="doc-soon">{s.upcoming}</span>}
              </a>
            ))}
          </nav>
          <article className="doc-body">
            {SECTIONS.map((s) => (
              <section key={s.id} id={s.id} className="doc-section">
                <h2>
                  {s.title}
                  {s.upcoming && <span className="doc-soon">Coming in {s.upcoming}</span>}
                </h2>
                {s.body}
              </section>
            ))}
          </article>
        </div>
      </main>
      <Footer home={false} />
    </>
  )
}
