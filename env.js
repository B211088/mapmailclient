// Load environment variables from server /config endpoint
// The server reads BACKEND_URL from its .env file
const BACKEND_URL = "https://mapmailgmxbe.onrender.com";
window.BACKEND_URL = BACKEND_URL;

console.log('✓ Backend URL:', window.BACKEND_URL);
