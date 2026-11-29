import { useEffect, useState } from "react";
import { NotificationPreferenceServiceFactory } from "./notificationPreferences";
import { config } from "./config";

const CHANNELS = [
  { key: "email", label: "Email" },
  { key: "push", label: "Push notifications" },
  { key: "sms", label: "SMS" },
];

export default function NotificationSettings({ userId }) {
  const service = NotificationPreferenceServiceFactory.create(config);
  const [prefs, setPrefs] = useState(null);
  const [error, setError] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [advancedOpen, setAdvancedOpen] = useState(false);

  useEffect(() => {
    service.getPreferences(userId).then(setPrefs).catch((e) => setError(e.message));
  }, [userId]);

  async function toggle(key) {
    if (config.confirmBeforeEveryChange && !window.confirm("Are you sure you want to change this setting?")) return;
    const next = { ...prefs, [key]: !prefs[key] };
    try {
      setPrefs(await service.updatePreferences(userId, next));
    } catch (e) {
      setError(e.message);
    }
  }

  async function turnOffAll() {
    if (!window.confirm("Are you sure? This will turn off all notifications.")) return;
    setPrefs(await service.updatePreferences(userId, { email: false, push: false, sms: false }));
  }

  if (error) return <div className="error">{error}</div>;
  if (!prefs) return null;

  return (
    <div>
      <h1>Notification settings</h1>
      {CHANNELS.map((c) => (
        <label key={c.key}>
          <input type="checkbox" checked={prefs[c.key]} onChange={() => toggle(c.key)} /> {c.label}
        </label>
      ))}
      <button className="kebab" onClick={() => setMenuOpen(!menuOpen)}>⋮</button>
      {menuOpen && (
        <div className="menu">
          <button onClick={() => setAdvancedOpen(!advancedOpen)}>Advanced</button>
          {advancedOpen && (
            <div className="submenu">
              <button onClick={turnOffAll}>Turn off all notifications</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
