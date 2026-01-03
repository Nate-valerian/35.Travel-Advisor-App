const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function (app) {
  app.use(
    "/api/travel-advisor",
    createProxyMiddleware({
      target: "https://travel-advisor.p.rapidapi.com",
      changeOrigin: true,
      pathRewrite: { "^/api/travel-advisor": "" },
      headers: {
        "X-RapidAPI-Key": "9bbb604f6fmsh2e668933ded04d2p1dda3ejsnb8e28e1ab995",
        "X-RapidAPI-Host": "travel-advisor.p.rapidapi.com",
      },
    })
  );

  app.use(
    "/api/weather",
    createProxyMiddleware({
      target: "https://community-open-weather-map.p.rapidapi.com",
      changeOrigin: true,
      pathRewrite: { "^/api/weather": "" },
      headers: {
        "x-rapidapi-key": "9bbb604f6fmsh2e668933ded04d2p1dda3ejsnb8e28e1ab995",
        "x-rapidapi-host": "community-open-weather-map.p.rapidapi.com",
      },
    })
  );
};
