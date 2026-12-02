
function login(username, password) {
  let role;

  if (username === "admin" && password === "admin123") {
    role = "admin";
  } else if (username === "staff" && password === "staff123") {
    role = "staff";
  } else if (username === "student" && password === "student123") {
    role = "student";
  } else {
    return null;
  }

  const session = { username: username, role: role };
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

    if (
      session &&
      ["admin", "staff", "student"].includes(session.role)
    ) {
      return session;
    }
  } catch {
    // Invalid session
  }

  sessionStorage.removeItem("session");
  return null;
}

function requireRole(role) {
  const session = getSession();

  if (!session) {
    window.location.href = "../index.html";
  } else if (session.role !== role) {
    window.location.href = session.role + "-dashboard.html";
  }
}

function logout() {
  sessionStorage.removeItem("session");
  window.location.href = "../index.html";
}
