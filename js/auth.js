const USERS = [
  { username: "admin",   password: "admin123",   role: "admin" },
  { username: "manager", password: "manager123", role: "manager" },
  { username: "staff",   password: "staff123",   role: "staff" }
];

const DASHBOARDS = {
  admin: "admin-dashboard.html",
  manager: "manager-dashboard.html",
  staff: "staff-dashboard.html"
};

function login(username, password) {
  const user = USERS.find(function (u) {
    return u.username === username && u.password === password;
  });

  if (!user) {
    return null;
  }

  const session = { username: user.username, role: user.role };
  sessionStorage.setItem("session", JSON.stringify(session));
  return session;
}

function getSession() {
  const savedSession = sessionStorage.getItem("session");
  if (!savedSession) {
    return null;
  }

  try {
    const session = JSON.parse(savedSession);
    if (session && DASHBOARDS[session.role]) {
      return session;
    }
  } catch {
  }

  return null;
}

function getDashboardPath(role) {
  return "dashboard/" + DASHBOARDS[role];
}

function requireRole(role) {
  const session = getSession();

  if (!session) {
    window.location.href = "../index.html";
    return;
  }

  if (session.role !== role) {
    window.location.href = DASHBOARDS[session.role];
  }
}

function logout() {
  sessionStorage.removeItem("session");
  window.location.href = "../index.html";
}
