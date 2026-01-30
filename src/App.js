import logo from './logo.svg';
import './App.css';

function App() {
  return ( <div 
      style={{ 
        fontFamily: "Arial, sans-serif", 
        lineHeight: 1.6, 
        padding: "40px 20px", 
        maxWidth: "1000px", 
        margin: "0 auto", 
        background: "linear-gradient(to right, #1f1c2c, #928dab)", 
        color: "#f0f0f0", 
        minHeight: "100vh"
      }}
    >
      
      {/* Header Section */}
      <header style={{ textAlign: "center", marginBottom: "50px" }}>
        <h1 style={{ fontSize: "3em", color: "#fff" }}>🎬 Anshul Rawat</h1>
        <h2 style={{ fontSize: "1.5em", color: "#ddd" }}>Video Editor & Content Creator</h2>
      </header>

      {/* About Section */}
      <section style={{ marginBottom: "40px" }}>
        <p style={{ fontSize: "1.2em", color: "#e0e0e0" }}>
          Hi, I’m Anshul. I create cinematic reels, YouTube videos, and short-form content for creators and brands. I love telling stories through video and making every frame visually stunning.
        </p>
      </section>

      {/* Skills Section */}
      <section style={{ marginBottom: "40px" }}>
        <h3 style={{ color: "#fff", marginBottom: "10px" }}>My Skills</h3>
        <ul style={{ color: "#e0e0e0" }}>
          <li>Premiere Pro</li>
          <li>After Effects</li>
          <li>CapCut</li>
          <li>Color Grading</li>
          <li>Short-form Storytelling</li>
        </ul>
      </section>

      {/* Contact Section */}
      <section style={{ marginBottom: "40px" }}>
        <h3 style={{ color: "#fff", marginBottom: "10px" }}>Contact</h3>
        <p>Email: <a href="https://mail.google.com/mail/u/1/#inbox" style={{ color: "#ffd700" }}>anshulrawat72929@gmail.com</a></p>
        <p>Instagram: <a href="https://www.instagram.com/anshul_boosts/" target="_blank" style={{ color: "#ffd700" }}>@anshul_boosts</a></p>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: "center", color: "#ccc", marginTop: "60px" }}>
        &copy; 2026 Anshul Rawat. All rights reserved.
      </footer>

    </div>
    
  );
}

export default App;

