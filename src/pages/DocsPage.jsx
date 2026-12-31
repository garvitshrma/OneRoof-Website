import { useEffect, useState } from 'react'
import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'
import { DOWNLOAD_URL, RELEASES_URL } from '../links.js'

// Small helpers so the content below reads like a document
const K = ({ children }) => <kbd className="doc-kbd">{children}</kbd>
const Note = ({ children }) => <p className="doc-note">{children}</p>

// Screenshots of oneroof itself, at the top of the docs
const SHOTS = [
  {
    src: '/docs/screens/canvas-claude.webp',
    alt: 'A project on the oneroof canvas, with its code, GitHub and Vercel blocks joined by lines, and the Claude panel open beside it',
    caption: 'A project on the canvas, with Claude working beside it'
  },
  {
    src: '/docs/screens/changes-panel.webp',
    alt: 'The Changes panel showing a changed file with its new lines highlighted in green',
    caption: 'See what changed before you save'
  },
  {
    src: '/docs/screens/quick-tab.webp',
    alt: 'The quick tab dropped down from the top of the screen, listing four projects with their live status',
    caption: 'The quick tab: every project, one hover away'
  },
  {
    src: '/docs/screens/settings-accounts.webp',
    alt: 'Settings, Accounts: GitHub, Vercel, Render and Claude Code all signed in',
    caption: 'All your accounts in one place'
  }
]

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
            <strong>Press Put it online.</strong> Setting up only lays out the blocks; nothing is
            saved or uploaded until you press this. oneroof then works through every step while you
            watch, and gives you your website&apos;s address at the end.
          </li>
        </ol>
        <Note>
          Desktop and mobile apps (Electron, Tauri, Flutter, React Native) don&apos;t run on a web
          host. oneroof recognises them, keeps them safe on GitHub, and can run Electron and Tauri
          apps on your computer.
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
              uploaded, and saves your changes. Leave the note empty and oneroof writes one for you, in plain words.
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
          Right-click the canvas, or press <b>+</b> in the top bar, to add one yourself. Drag from a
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
    id: 'changes',
    title: 'See what changed',
    body: (
      <>
        <p>
          Press the <b>Changes</b> icon at the top, or <K>Ctrl</K>+<K>Shift</K>+<K>G</K>. It lists
          every file that changed since your last save to GitHub: new, changed or deleted, with the
          lines added and removed. It keeps up as you, Claude or your editor change files.
        </p>
        <ul className="doc-list">
          <li>Click a file to see its changes highlighted. <b>Whole file</b> shows all of it.</li>
          <li><b>Edit</b> changes it right there; <K>Ctrl</K>+<K>S</K> saves.</li>
          <li><b>Ask Claude</b> sends a question about the file to the Claude panel.</li>
          <li><b>Open in my editor</b> opens it in VS Code or Cursor, if you have one.</li>
          <li>
            <b>Undo changes</b> puts the file back how it was at your last save. The version you
            had goes to the Recycle Bin, so you can get it back.
          </li>
        </ul>
        <p>
          When you&apos;re happy, write a note (or leave it empty) and press <b>Save to GitHub</b>.
          Files with keys, like <code>.env</code>, are listed but never shown.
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
          Press the chat icon in the top bar and say what you want, like &ldquo;put this online with a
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
          oneroof and your files.
        </Note>
      </>
    )
  },
  {
    id: 'point',
    title: 'Point and change',
    body: (
      <>
        <p>
          Open the preview, press the pen and draw a rough circle around anything on your site. Then
          say what should change. oneroof finds the code behind it and changes it, with <b>Undo</b>{' '}
          if you don&apos;t like the result.
        </p>
        <ul className="doc-list">
          <li>Hold <K>Ctrl</K>+<K>Alt</K> to draw and speak at the same time.</li>
          <li>In Vite and React projects, oneroof knows the exact file and line of what you circled.</li>
          <li>Pick who makes the change: <b>oneroof AI</b> for quick edits, <b>Claude</b> for bigger ones.</li>
        </ul>
      </>
    )
  },
  {
    id: 'claude',
    title: 'Claude Code in oneroof',
    body: (
      <>
        <p>
          Press the <b>Claude</b> button at the top and your own Claude Code opens in a panel,
          working in the project you have open, signed in with your own Claude account. If it
          isn&apos;t installed, oneroof asks first, then installs it with Anthropic&apos;s installer.
        </p>
        <p>
          Through oneroof, Claude can look at your running site on desktop or phone width, and see
          what you circled. Each project keeps its own conversation.
        </p>
        <Note>
          Claude Code is made by Anthropic. oneroof runs your own copy with your own account.
        </Note>
      </>
    )
  },
  {
    id: 'run',
    title: 'Backends and desktop apps',
    body: (
      <>
        <p>
          The preview runs more than websites. Django, Flask, FastAPI and Node backends start next to
          the website, and the website is told where the backend is. Python projects get their own
          environment, so your computer&apos;s Python isn&apos;t touched.
        </p>
        <p>
          Electron and Tauri apps open in their own window, with their output and errors shown in
          oneroof. When something doesn&apos;t start, oneroof says why and offers a button that fixes
          it where it can.
        </p>
      </>
    )
  },
  {
    id: 'editors',
    title: 'AI editors',
    body: (
      <>
        <p>
          Claude, Cursor and Claude Code can use oneroof for you. Ask &ldquo;put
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
          oneroof runs on your computer and does its work directly with GitHub, Vercel, Render and
          your AI provider. Your tokens and keys are stored encrypted by Windows on your computer.
        </p>
        <p>
          It has one small server, for two jobs. It checks who you are with GitHub and writes commit
          notes from a summary of what changed, and it finishes the Vercel sign-in. It never keeps
          your tokens and never stores or logs your code.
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
        <section className="doc-shots" aria-label="What oneroof looks like">
          {SHOTS.map((s, k) => (
            <figure key={s.src} className={k === 0 ? 'is-main' : undefined}>
              <a href={s.src} target="_blank" rel="noreferrer">
                <img src={s.src} alt={s.alt} width="1920" height="1200" loading={k === 0 ? 'eager' : 'lazy'} decoding="async" />
              </a>
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </section>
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
