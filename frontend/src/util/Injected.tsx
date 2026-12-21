//Values that are inserted when building
let env = {
    api_url: import.meta.env.VITE_API_URL,
    identity_url: import.meta.env.VITE_OAUTH_URL,
    client_id: import.meta.env.VITE_OAUTH_CLIENT_ID,
    host_url: `https://${import.meta.env.VITE_HOST_URL}`
};
export default env;
