// Load environment variables from server /config endpoint
// The server reads BACKEND_URL from its .env file
const BACKEND_URL = "https://mapmailgmxbe.onrender.com";

async function loadBackendUrl() {
  try {
    // Fetch config from server - server will return PUBLIC_API_URL from its .env
    const response = await fetch('/config');
    if (response.ok) {
      const config = await response.json();
      window.BACKEND_URL = config.apiUrl;
      console.log('✓ Backend URL loaded from server:', window.BACKEND_URL);
    }
  } catch (error) {
    console.error('Cannot load config from /config endpoint');
    window.BACKEND_URL = 'http://localhost:3000'; // Fallback default
  }
}

// Load immediately
loadBackendUrl();
