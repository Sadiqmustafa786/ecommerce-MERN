const PRODUCTION_FRONTEND_URL = "https://ecommerce-mern-yhn5.vercel.app";
const DEVELOPMENT_FRONTEND_URL = "http://localhost:5173";

export const getFrontendUrl = (env = process.env) => {
  const configuredUrl = env.FRONTEND_URL?.trim().replace(/\/+$/, "");
  const pointsToLocalhost =
    /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(configuredUrl || "");

  if (env.NODE_ENV === "production" && (!configuredUrl || pointsToLocalhost)) {
    return PRODUCTION_FRONTEND_URL;
  }

  return configuredUrl || DEVELOPMENT_FRONTEND_URL;
};
