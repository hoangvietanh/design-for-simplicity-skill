// Data access for notification preferences.
export class NotificationPreferenceRepositoryInterface {
  async load(userId) { throw new Error("not implemented"); }
  async save(userId, prefs) { throw new Error("not implemented"); }
}

export class HttpNotificationPreferenceRepository extends NotificationPreferenceRepositoryInterface {
  constructor(baseUrl) { super(); this.baseUrl = baseUrl; }
  async load(userId) {
    const res = await fetch(`${this.baseUrl}/users/${userId}/notifications`);
    if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
    return res.json();
  }
  async save(userId, prefs) {
    const res = await fetch(`${this.baseUrl}/users/${userId}/notifications`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(prefs),
    });
    if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
    return res.json();
  }
}

export class NotificationPreferenceService {
  constructor(repository) { this.repository = repository; }
  getPreferences(userId) { return this.repository.load(userId); }
  updatePreferences(userId, prefs) { return this.repository.save(userId, prefs); }
}

export class NotificationPreferenceServiceFactory {
  static create(config) {
    return new NotificationPreferenceService(new HttpNotificationPreferenceRepository(config.apiBaseUrl));
  }
}
