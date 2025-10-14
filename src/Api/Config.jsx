const localURL = "http://127.0.0.1:8000/";
// const productionURL = "https://api.hominex.in/"; // apna real domain yahan daalna jab deploy kare

// Automatically pick base URL depending on environment
// Fallback added in case productionURL is commented
const baseURL =
  window.location.hostname === "localhost" ? localURL : (typeof productionURL !== "undefined" ? productionURL : localURL);

const config = {
  apiBaseURL: `${baseURL}`,
  staticBaseURL: `${baseURL}`,
  apiTimeout: 500000, // 500s = 8 minutes
};

export default config;
