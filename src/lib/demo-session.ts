const DEMO_SESSION_KEY = 'roompi-demo-session';

export type DemoSession = {
  name: string;
  email: string;
  role: 'admin';
};

export function getDemoSession(): DemoSession | null {
  try {
    const raw = localStorage.getItem(DEMO_SESSION_KEY);
    return raw ? (JSON.parse(raw) as DemoSession) : null;
  } catch {
    return null;
  }
}

export function hasDemoSession(): boolean {
  return getDemoSession() !== null;
}

export function createDemoSession(email: string) {
  const session: DemoSession = {
    name: 'Alya Rahman',
    email,
    role: 'admin',
  };

  localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(session));
  return session;
}

export function clearDemoSession() {
  localStorage.removeItem(DEMO_SESSION_KEY);
}

