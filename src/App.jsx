
import { useState } from 'react'
import './App.css'
import { generateWebsite } from './generator'

function App() {
  const [prompt, setPrompt] = useState('')
  const [websiteCode, setWebsiteCode] = useState('')
  const [generated, setGenerated] = useState(false)
  const [loading, setLoading] = useState(false)
  const [activePage, setActivePage] = useState('Dashboard')
  const [projects, setProjects] = useState([])

  const handleGenerate = () => {
    if (!prompt.trim()) {
      alert('Please describe your website!')
      return
    }

    setLoading(true)

    try {
      const code = generateWebsite(prompt)
      setWebsiteCode(code)
      setGenerated(true)
      setProjects(prev => [
        { name: prompt, code },
        ...prev
      ])
    } catch (error) {
      alert('Generation failed: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const downloadWebsite = (code) => {
    const blob = new Blob([code], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'my-website.html'
    link.click()
    URL.revokeObjectURL(url)
  }

  const newWebsite = () => {
    setPrompt('')
    setWebsiteCode('')
    setGenerated(false)
    setActivePage('New Website')
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>✦ RAMAN AI</h2>
        <p>WEBSITE GENERATOR</p>
        <hr />

        <h4>WORKSPACE</h4>

        <p onClick={() => setActivePage('Dashboard')}>
          ✦ Dashboard
        </p>

        <p onClick={newWebsite}>
          ＋ New Website
        </p>

        <p onClick={() => setActivePage('My Projects')}>
          ◈ My Projects
        </p>

        <p onClick={() => setActivePage('Settings')}>
          ⚙ Settings
        </p>
      </aside>

      <main className="main">
        <header>
          <span>Raman AI Studio</span>
          <button onClick={() => setActivePage('Upgrade')}>
            Upgrade
          </button>
        </header>

        {activePage === 'Dashboard' && (
          <section className="hero">
            <h1>Build Websites with AI.</h1>
            <p>Turn your ideas into beautiful websites.</p>
            <button onClick={newWebsite}>＋ Create New Website</button>
          </section>
        )}

        {activePage === 'New Website' && (
          <section className="hero">
            <h1>Create Your Website</h1>
            <p>Describe your dream website below.</p>

            <div className="generator">
              <textarea
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                placeholder="Describe your dream website..."
              />

              <button onClick={handleGenerate} disabled={loading}>
                {loading ? 'Generating...' : '✦ Generate Website'}
              </button>

              {generated && (
                <div className="projects">
                  <h2>Website Generated Successfully!</h2>

<iframe
  title="Generated Website Preview"
  srcDoc={websiteCode}
  style={{
    width: '100%',
    height: '600px',
    background: '#ffffff',
    border: '2px solid #d4af37',
    borderRadius: '12px',
    marginTop: '20px'
  }}
/>
                  <p>{prompt}</p>
                  <button onClick={() => downloadWebsite(websiteCode)}>
                    Download Website
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        {activePage === 'My Projects' && (
          <section className="projects">
            <h1>My Projects</h1>
            {projects.length === 0 ? (
              <p>No projects yet. Create your first website!</p>
            ) : (
              projects.map((project, index) => (
                <div key={index}>
                  <h3>{project.name}</h3>
                  <button onClick={() => downloadWebsite(project.code)}>
                    Download
                  </button>
                </div>
              ))
            )}
          </section>
        )}

        {activePage === 'Settings' && (
          <section className="projects">
            <h1>Settings</h1>
            <p>Raman AI Studio</p>
            <p>Theme: Premium Black & Gold</p>
            <p>Version: 1.0.0</p>
          </section>
        )}

        {activePage === 'Upgrade' && (
          <section className="projects">
            <h1>Upgrade Raman AI</h1>
            <p>Premium features are coming soon.</p>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
