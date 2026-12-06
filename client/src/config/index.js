// Runtime configuration. The API host comes from the environment so the same build can be
// pointed at a local server, a staging host or production without touching source.
const BASE_URL = process.env.VUE_APP_API_BASE_URL || 'http://localhost:3000';

export const config = {
  BASE_URL,
  TIMEOUT: Number(process.env.VUE_APP_API_TIMEOUT || 30000),
};

export default config;
