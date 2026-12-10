
export function generateWebsite(prompt) {
  const title = prompt.trim() || "My New Website";

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHTML(title)}</title>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background: #080808;
  color: white;
  font-family: Arial, sans-serif;
}

header {
  padding: 25px 8%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #b89535;
}

.logo {
  color: #d4af37;
  font-size: 25px;
  font-weight: bold;
}

nav a {
  color: white;
  text-decoration: none;
  margin-left: 25px;
}

nav a:hover {
  color: #d4af37;
}

.hero {
  min-height: 75vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 40px 20px;
}

.hero h1 {
  font-size: clamp(36px, 6vw, 65px);
  color: #e6c45a;
  margin-bottom: 20px;
}

.hero p {
  color: #ccc;
  font-size: 19px;
  margin-bottom: 30px;
  max-width: 650px;
}

button {
  background: linear-gradient(135deg, #d4af37, #f5dc83);
  color: #080808;
  padding: 15px 35px;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  transform: translateY(-4px);
  box-shadow: 0 5px 25px #d4af3766;
}

section {
  padding: 70px 8%;
  text-align: center;
}

section h2 {
  color: #d4af37;
  margin-bottom: 20px;
  font-size: 32px;
}

footer {
  text-align: center;
  padding: 25px;
  border-top: 1px solid #b89535;
  color: #aaa;
}

@media(max-width:600px) {
  header {
    flex-direction: column;
    gap: 15px;
  }
  nav a {
    margin: 8px;
  }
}
</style>
</head>

<body>

<header>
  <div class="logo">RAMAN AI</div>
  <nav>
    <a href="#home">Home</a>
    <a href="#about">About</a>
    <a href="#contact">Contact</a>
  </nav>
</header>

<main>
  <div class="hero" id="home">
    <h1>${escapeHTML(title)}</h1>
    <p>Discover a modern website created with Raman AI Website Generator.</p>
    <button onclick="document.getElementById('about').scrollIntoView({behavior:'smooth'})">
      Get Started
    </button>
  </div>

  <section id="about">
    <h2>About Us</h2>
    <p>Your website is ready to customize and explore.</p>
  </section>

  <section id="contact">
    <h2>Contact Us</h2>
    <p>Welcome to your new digital experience.</p>
  </section>
</main>

<footer>
  © 2026 Raman AI Website Generator
</footer>

</body>
</html>`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}
