const API_BASE="https://localhost:5000/api/auth";
function getToken() {
    return localStorage.getItem("token");
}
export async function signup(name, email, password) {
    const res=await fetch(`${API_BASE}/signup`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ name, email, password }),
    });
    const data=await res.json();
    if (!res.ok) throw new Error(data.message || "Signup failed");
    localStorage.setItem("token", data.token);
    return data.user;
}
export async function login(email, password) {
    const res=await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ email, password }),
    });
    const data=await res.json();
    if (!res.ok) throw new Error(data.message || "Login failed");
    localStorage.setItem("token", data.token);
    return data.user;
}
export async function fetchMe() {
    const res=await fetch(`${API_BASE}/me`, {
        method: "GET",
        headers:{ Authorization: `Bearer ${getToken()}` },
    });
    const data=await res.json();
    if (!res.ok) throw new Error(data.message || "Not authorized");
    return data;
}
export function logout() {
    localStorage.removeItem("token");
}