/*
 * Admin sign-in for the prototype
 * The Espresso Edit - CP317A Group 28
 *
 * PROTOTYPE ONLY: there is no server, so the check runs in the browser and
 * the session is kept in sessionStorage (cleared when the tab is closed).
 * This keeps customers from wandering into the admin pages by accident but
 * is NOT real security. A production version would check credentials on a
 * server and store hashed passwords. See the report's Ethical Dimensions.
 *
 * Test credentials:  username: admin   password: espresso2026
 */

const ADMIN_SESSION_KEY = "espresso-edit-admin-session";
const ADMIN_ACCOUNTS = [{ username: "admin", password: "espresso2026", name: "Store Admin" }];

function checkCredentials(username, password, accounts = ADMIN_ACCOUNTS) {
  const user = String(username || "").trim().toLowerCase();
  const match = accounts.find((a) => a.username === user && a.password === String(password || ""));
  return match ? { username: match.username, name: match.name } : null;
}

function isSignedIn() {
  try { return Boolean(sessionStorage.getItem(ADMIN_SESSION_KEY)); } catch (e) { return false; }
}

function signIn(username, password) {
  const account = checkCredentials(username, password);
  if (!account) return false;
  try { sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(account)); } catch (e) { /* ignore */ }
  return true;
}

function signOut() {
  try { sessionStorage.removeItem(ADMIN_SESSION_KEY); } catch (e) { /* ignore */ }
}

// Call at the top of every admin page.
function requireAdmin() {
  if (!isSignedIn()) {
    const back = encodeURIComponent(location.pathname.split("/").pop() || "admin.html");
    location.replace("login.html?next=" + back);
  }
}

const Auth = { checkCredentials, isSignedIn, signIn, signOut, requireAdmin };
if (typeof window !== "undefined") window.Auth = Auth;
if (typeof module !== "undefined" && module.exports) module.exports = Auth;
