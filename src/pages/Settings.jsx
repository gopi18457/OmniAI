
import { useState,useEffect } from "react";
import {
  getConversations,
  saveConversations
} from "../utils/storage";
import { clearImageHistory } from "../utils/imageStorage";
import "../styles/settings.css";

function Settings() {
  const [name, setName] = useState(
    localStorage.getItem("omniName") || "OmniAI User"
  );

  const [email, setEmail] = useState(
  localStorage.getItem("omniEmail") || ""
);

const [avatar, setAvatar] = useState(
  localStorage.getItem("omniAvatar") || "👨‍💻"
);

  const [responseStyle, setResponseStyle] = useState(
    localStorage.getItem("responseStyle") || "balanced"
  );

  const [theme, setTheme] = useState(
  localStorage.getItem("omniTheme") || "dark"
);

const [accentColor, setAccentColor] = useState(
  localStorage.getItem("omniAccent") || "#6366f1"
);

useEffect(() => {
  document.body.classList.toggle(
    "light-theme",
    theme === "light"
  );

  localStorage.setItem("omniTheme", theme);
}, [theme]);

useEffect(() => {
  document.documentElement.style.setProperty(
    "--accent-color",
    accentColor
  );

  localStorage.setItem("omniAccent", accentColor);
}, [accentColor]);

 function handleSave() {
  localStorage.setItem("omniName", name);
  localStorage.setItem("omniEmail", email);
  localStorage.setItem("omniAvatar", avatar);
  localStorage.setItem("responseStyle", responseStyle);

  alert("Profile and settings saved successfully!");
  window.dispatchEvent(new Event("profileUpdated"));
}

  function handleClearChats() {
    if (!window.confirm("Delete all chat conversations?")) return;

    saveConversations([]);
    alert("Chat history cleared!");
  }

  function handleClearImages() {
    if (!window.confirm("Delete all generated image history?")) return;

    clearImageHistory();
    alert("Image history cleared!");
  }

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your OmniAI experience.</p>
      </div>

     

<section className="settings-section">
  <h2>Profile Settings</h2>
  <p className="settings-description">
    Customize your personal OmniAI profile.
  </p>

  <div className="profile-avatar">
    <div className="avatar-preview">
      {avatar}
    </div>

    <div className="avatar-options">
      <label>Choose Avatar</label>

      <div className="avatar-list">
        {["👨‍💻", "🤖", "😎", "🚀", "🎨", "👨‍🎓"].map(
          (item) => (
            <button
              type="button"
              key={item}
              className={avatar === item ? "selected-avatar" : ""}
              onClick={() => setAvatar(item)}
            >
              {item}
            </button>
          )
        )}
      </div>
    </div>
  </div>

  <div className="profile-preview-info">
    <h3>{name || "Your Name"}</h3>
    <p>{email || "your@email.com"}</p>
  </div>

  <label>Display Name</label>
  <input
    type="text"
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="Enter your name"
  />

  <label>Email Address</label>
  <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="Enter your email"
  />
</section>



      <section className="settings-section">
  <h2>Appearance</h2>

  <label>Choose Theme</label>

  <select
    value={theme}
    onChange={(e) => setTheme(e.target.value)}
  >
    <option value="dark">Dark Theme</option>
    <option value="light">Light Theme</option>
  </select>
</section>


<div className="theme-preview-grid">

  <div
    className={`theme-preview dark-preview ${
      theme === "dark" ? "active-theme" : ""
    }`}
    onClick={() => setTheme("dark")}
  >
    <div className="preview-top"></div>
    <div className="preview-content">
      <span></span>
      <span></span>
      <span></span>
    </div>
    <h3>🌙 Dark Mode</h3>
    <p>Easy on the eyes</p>
  </div>

  <div
    className={`theme-preview light-preview ${
      theme === "light" ? "active-theme" : ""
    }`}
    onClick={() => setTheme("light")}
  >
    <div className="preview-top"></div>
    <div className="preview-content">
      <span></span>
      <span></span>
      <span></span>
    </div>
    <h3>☀️ Light Mode</h3>
    <p>Clean and bright</p>
  </div>

</div>


<div className="accent-picker">
  <label>Accent Colour</label>

  <div className="accent-control">
    <input
      type="color"
      value={accentColor}
      onChange={(e) => setAccentColor(e.target.value)}
    />

    <span>{accentColor.toUpperCase()}</span>
  </div>
</div>

      <section className="settings-section">
        <h2>AI Preferences</h2>

        <label>Response Style</label>

        <select
          value={responseStyle}
          onChange={(e) => setResponseStyle(e.target.value)}
        >
          <option value="balanced">Balanced</option>
          <option value="creative">Creative</option>
          <option value="precise">Precise</option>
        </select>
      </section>

      <section className="settings-section">
        <h2>Data Management</h2>

        <div className="settings-option">
          <div>
            <h3>Chat History</h3>
            <p>Delete all saved conversations.</p>
          </div>
          <button className="danger-btn" onClick={handleClearChats}>
            Clear Chats
          </button>
        </div>

        <div className="settings-option">
          <div>
            <h3>Image History</h3>
            <p>Delete all generated image history.</p>
          </div>
          <button className="danger-btn" onClick={handleClearImages}>
            Clear Images
          </button>
        </div>
      </section>

      <section className="settings-section">
        <h2>About</h2>
        <div className="settings-option">
          <div>
            <h3>OmniAI</h3>
            <p>Your personal Text AI and Image AI platform.</p>
          </div>
          <span className="settings-status">v1.0.0</span>
        </div>
      </section>

      <button className="save-settings-btn" onClick={handleSave}>
        Save Settings
      </button>
    </div>
  );
}

export default Settings;
