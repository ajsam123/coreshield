import axios from "axios";
const API_BASE_URL = "https://core-shield.onrender.com";

// Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("jwt");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* ----------------------------- 🔑 Key Management ------------------------------ */
export const generateKeyPair = async () => {
  const keyPair = await window.crypto.subtle.generateKey(
    { name: "ECDSA", namedCurve: "P-256" },
    true,
    ["sign", "verify"]
  );

  // Export public key PEM
  const publicKeyBuffer = await window.crypto.subtle.exportKey(
    "spki",
    keyPair.publicKey
  );
  const publicKeyPem = arrayBufferToPem(publicKeyBuffer, "PUBLIC KEY");

  // Export private key JWK for storage
  const privateKeyJwk = await window.crypto.subtle.exportKey(
    "jwk",
    keyPair.privateKey
  );

  return { publicKeyPem, privateKeyJwk };
};

const arrayBufferToPem = (buffer, type) => {
  const base64 = btoa(String.fromCharCode(...new Uint8Array(buffer)));
  const formatted = base64.match(/.{1,64}/g).join("\n");
  return `-----BEGIN ${type}-----\n${formatted}\n-----END ${type}-----`;
};

/* ----------------------------- 🔐 Security Helpers ------------------------------ */
export const generateBrowserFingerprint = () => {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  ctx.textBaseline = "top";
  ctx.font = "14px Arial";
  ctx.fillText("Browser fingerprint", 2, 2);

  const fingerprint = {
    userAgent: navigator.userAgent,
    language: navigator.language,
    platform: navigator.platform,
    screen: `${screen.width}x${screen.height}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    canvas: canvas.toDataURL(),
  };

  return btoa(JSON.stringify(fingerprint));
};

export const generateChallengeAndSignature = async (privateKeyJwk) => {
  // Import the private key from JWK format
  const privateKey = await window.crypto.subtle.importKey(
    "jwk",
    privateKeyJwk,
    { name: "ECDSA", namedCurve: "P-256" },
    true,
    ["sign"]
  );

  const challenge = window.crypto.getRandomValues(new Uint8Array(32));
  const signature = await window.crypto.subtle.sign(
    { name: "ECDSA", hash: { name: "SHA-256" } },
    privateKey,
    challenge
  );

  return {
    challenge: btoa(String.fromCharCode(...challenge)),
    signature: btoa(String.fromCharCode(...new Uint8Array(signature))),
  };
};

export const captureKeystrokeTiming = () =>
  new Promise((resolve) => {
    const keystrokes = [];
    let startTime = null;

    const handleKeyDown = () => {
      if (!startTime) startTime = Date.now();
      keystrokes.push(Date.now() - startTime);
    };

    const handleKeyUp = () => {
      if (keystrokes.length >= 5) {
        document.removeEventListener("keydown", handleKeyDown);
        document.removeEventListener("keyup", handleKeyUp);
        resolve(keystrokes.slice(0, 10));
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);

    setTimeout(() => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
      resolve(keystrokes.length > 0 ? keystrokes : [100, 120, 110, 95, 105]);
    }, 10000);
  });

export const getGeolocation = () =>
  new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve({ country: "NG", city: "Lagos", lat: 6.5244, lon: 3.3792 });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) =>
        resolve({
          country: "NG",
          city: "Lagos",
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        }),
      () => resolve({ country: "NG", city: "Lagos", lat: 6.5244, lon: 3.3792 })
    );
  });

/* ----------------------------- 📡 API Functions ------------------------------ */
export const authAPI = {
  health: () => api.get("/health"),

  signup: (email, password) => api.post("api/auth/signup", { email, password }),

  verifyEmail: (email, otp) =>
    api.post("api/auth/verify-email", { email, otp }),

  registerDevice: (email, publicKeyPem, browserFpHash, firstSeenIp) =>
    api.post("api/auth/register-device", {
      email,
      public_jwk: { pem: publicKeyPem },
      browser_fp_hash: browserFpHash,
      first_seen_ip: firstSeenIp,
    }),

  // Password-based login
  loginWithPassword: async (email, password, deviceId, privateKeyJwk) => {
    const browserFpHash = generateBrowserFingerprint();
    const geo = await getGeolocation();
    const keystrokeVector = await captureKeystrokeTiming();

    const { challenge, signature } = await generateChallengeAndSignature(
      privateKeyJwk
    );

    const rttStart = Date.now();
    await api.get("/health");
    const rttMs = Date.now() - rttStart;

    return api.post("api/auth/login-password", {
      email,
      password,
      device_id: deviceId,
      challenge_b64: challenge,
      signature_b64: signature,
      browser_fp_hash: browserFpHash,
      posture: "secure",
      rtt_ms: rttMs,
      keystroke_vector: keystrokeVector,
      geo,
    });
  },

  // Passwordless login using key
  loginWithKey: async (email, deviceId, privateKeyJwk) => {
    const { challenge, signature } = await generateChallengeAndSignature(
      privateKeyJwk
    );
    const browserFpHash = generateBrowserFingerprint();
    const geo = await getGeolocation();
    const keystrokeVector = await captureKeystrokeTiming();

    const rttStart = Date.now();
    await api.get("/health");
    const rttMs = Date.now() - rttStart;

    return api.post("/api/auth/login", {
      email,
      device_id: deviceId,
      challenge_b64: challenge,
      signature_b64: signature,
      browser_fp_hash: browserFpHash,
      posture: "secure",
      rtt_ms: rttMs,
      keystroke_vector: keystrokeVector,
      geo,
    });
  },
};

export default api;
