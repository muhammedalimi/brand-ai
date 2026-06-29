import "./App.css";

export default function App() {
  return (
    <main className="app">
      <nav className="navbar">
        <div className="logo">
        <span className="logoMark">✦</span>
         Brand AI
        </div>

        <div className="navLinks">
          <a href="#features">Features</a>
          <a href="#preview">Preview</a>
          <a href="#roadmap">Roadmap</a>
        </div>

        <button className="navButton">Start Building</button>
      </nav>
{/* 
      <section className="hero">
        <p className="badge">AI brand identity generator</p>

        <h1>From idea to brand in minutes</h1>

        <p className="heroText">
          Describe your business and generate a complete starter brand system:
          colors, typography, tone, and a live website preview.
        </p>

        <div className="heroActions">
          <button className="primaryButton">Generate Brand</button>
          <button className="secondaryButton">View Demo</button>
        </div>
      </section> */}
      <section className="hero">
        <p className="badge">AI brand identity generator</p>

        <h1>From idea to brand in minutes.</h1>

        <p className="heroText">
         
         Describe your business and generate a complete starter brand system:
         colors, typography, tone, and a live website preview.
        </p>

      <div className="heroActions">
        <button className="primaryButton">Generate Brand</button>
        <button className="secondaryButton">View Demo</button>
      </div>

      <div className="trustLine">
        <span>✓ Palette generation</span>
        <span>✓ Typography</span>
        <span>✓ Brand strategy</span>
        <span>✓ Website preview</span>
      </div>
      </section>

      <section className="previewCard" id="preview">
        <div className="previewHeader">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className="previewContent">
          <div>
            <p className="miniLabel">Generated Brand</p>
            <h2>Luxury African Skincare</h2>
            <p>
              Elegant, natural, premium brand direction with warm earth tones
              and soft neutrals.
            </p>
          </div>
          {/* <div className="paletteRow">
          <div style={{ background: "var(--primary)" }}></div>
          <div style={{ background: "var(--secondary)" }}></div>
          <div style={{ background: "var(--accent)" }}></div>
          <div style={{ background: "var(--surface)" }}></div>
          <div style={{ background: "var(--text)" }}></div>
        </div> */}

          <div className="paletteRow">
            <div style={{ background: "#7c3aed" }}></div>
            <div style={{ background: "#f97316" }}></div>
            <div style={{ background: "#facc15" }}></div>
            <div style={{ background: "#fff7ed" }}></div>
            <div style={{ background: "#111827" }}></div>
          </div>
        </div>
      </section>
    </main>
  );
}