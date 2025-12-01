// src/services/api.js
import axios from "axios";

/**
 * API wrapper using axios.
 *
 * - Sends cookies automatically via `withCredentials: true` (so HttpOnly cookies are included).
 * - If a JS-visible token exists (in-memory or localStorage), it will add:
 *      Authorization: Bearer <token>
 *   This is useful if your SPA manages the token itself (not HttpOnly cookie).
 *
 * Usage:
 *   import api from './api';
 *   api.auth.login(...).then(...)
 *
 * Security note:
 *   If your backend uses HttpOnly cookies to store JWTs, JavaScript cannot read them.
 *   In that scenario, you should NOT rely on the Authorization header; the browser sends
 *   the cookie automatically when credentials: include / withCredentials is set.
 */

// base URL configurable via env var
// const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:8080";
const API_BASE = "http://localhost:8080";

// In-memory token (preferred over localStorage for security)
// For persistence across reloads you can read/write localStorage as well.
let inMemoryAccessToken = null;

// In-memory user details
let inMemoryUser = null;

// Try to initialize from localStorage if persisted
try {
    const persistedUser = localStorage.getItem("USER_DETAILS");
    if (persistedUser) inMemoryUser = JSON.parse(persistedUser);
} catch (e) {
    // ignore parse errors
}

// Optional: if you want persistence across reloads, you can initialize from localStorage:
// const persisted = localStorage.getItem("ACCESS_TOKEN");
// if (persisted) inMemoryAccessToken = persisted;

// Create axios instance
const axiosInstance = axios.create({
    baseURL: API_BASE,
    withCredentials: true, // IMPORTANT: include cookies (HttpOnly cookies will be sent automatically)
    headers: {
        Accept: "application/json",
    },
    // timeout: 10000, // optional
});

// REQUEST INTERCEPTOR
// Attach Authorization header if a JS-visible token exists (inMemoryAccessToken or localStorage)
axiosInstance.interceptors.request.use(
    (config) => {
        // Prefer in-memory token
        const token = inMemoryAccessToken || localStorage.getItem("ACCESS_TOKEN");
        console.log("token: " + token);
        console.log("inMemoryAccessToken: " + inMemoryAccessToken);
        if (token) {
            // attach header
            config.headers = config.headers || {};
            config.headers["Authorization"] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR (basic error pass-through)
// You can expand this to handle 401 -> refresh token flow, global error logging, etc.
axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
        // Example place to implement refresh token rotation / retry logic.
        // Keep simple for now: just forward the error.
        return Promise.reject(error);
    }
);

/* --- Helper functions to manage JS-visible token --- */

/**
 * Set the access token in memory (and optionally persist to localStorage).
 * Use this if your backend returns the token in the response body and you want to
 * store it for manual Authorization usage (not required for HttpOnly-cookie setups).
 *
 * @param {string|null} token
 * @param {boolean} [persist=false]  // if true, also save to localStorage
 */
function setAccessToken(token, persist = false) {
    inMemoryAccessToken = token;
    if (persist) {
        if (token) localStorage.setItem("ACCESS_TOKEN", token);
        else localStorage.removeItem("ACCESS_TOKEN");
    }
}

/**
 * Clear the access token (in-memory + optional localStorage).
 */
function clearAccessToken() {
    inMemoryAccessToken = null;
    localStorage.removeItem("ACCESS_TOKEN");
}

/* --- API convenience functions --- */

async function request(path, { method = "GET", body = null, headers = {} } = {}) {
    try {
        const config = {
            url: path,
            method,
            headers,
            data: body ? body : undefined,
        };
        const res = await axiosInstance.request(config);
        // axios returns parsed JSON automatically (res.data)
        return { ok: true, status: res.status, body: res.data };
    } catch (err) {
        // Normalize error shape similar to fetch wrapper
        if (err.response) {
            // server responded with a status
            const body = err.response.data;
            return { ok: false, status: err.response.status, body };
        } else if (err.request) {
            // request made but no response
            return { ok: false, status: 0, body: { message: "No response from server" } };
        } else {
            // something else
            return { ok: false, status: 0, body: { message: err.message } };
        }
    }
}

function setUser(user, persist = false) {
    // user expected to be an object like { fullName, email, username, ... }
    inMemoryUser = user ? { ...user } : null;
    if (persist) {
        if (user) localStorage.setItem("USER_DETAILS", JSON.stringify(inMemoryUser));
        else localStorage.removeItem("USER_DETAILS");
    }
}

function clearUser() {
    inMemoryUser = null;
    try { localStorage.removeItem("USER_DETAILS"); } catch (e) {}
}

function getUser() {
    return inMemoryUser;
}

function getFullName() {
    return inMemoryUser ? inMemoryUser.fullName : null;
}

function getEmail() {
    return inMemoryUser ? inMemoryUser.email : null;
}

/* --- Exported API --- */

export const auth = {
    // If your backend sets HttpOnly cookies, login will return JSON but cookies
    // will be stored by the browser automatically. If backend returns tokens in body,
    // you can call setAccessToken(...) after a successful login.
    login: async (username, password, rememberMe) => request("/api/auth/login", { method: "POST", body: { username, password, rememberMe } }),
    register: async (firstName, lastName, username, email, password) => request("/api/auth/register", { method: "POST", body: { firstName, lastName, username, email, password } }),
    forgotPassword: async (email, frontendBaseUrl) => request("/api/auth/forgot-password", { method: "POST", body: { email, frontendBaseUrl } }),
    resetPassword: async (token, newPassword) => request("/api/auth/reset-password", { method: "POST", body: { token, newPassword } }),
    refresh: async () => request("/api/auth/refresh", { method: "POST" }),
    logout: async () => request("/api/auth/logout", { method: "POST" }),
};

export const profile = {
    me: () => request("/api/profile", { method: "GET" }),
};

// token helpers
export const tokenStore = {
    setAccessToken,   // call setAccessToken(token, persist?) if backend returns token in body
    clearAccessToken, // clear stored token
    getAccessToken: () => inMemoryAccessToken || localStorage.getItem("ACCESS_TOKEN"),
};

export const userStore = {
    setUser,
    clearUser,
    getUser,
    getFullName,
    getEmail,
};

export default { auth, profile, tokenStore, userStore };