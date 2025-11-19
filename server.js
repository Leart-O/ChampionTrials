const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files (your site)
app.use(express.static(path.join(__dirname)));

// Proxy /proxy/* to https://wonderplan.ai/*
app.use('/proxy', createProxyMiddleware({
  target: 'https://wonderplan.ai',
  changeOrigin: true,
  secure: true,
  pathRewrite: { '^/proxy': '' },
  onProxyRes(proxyRes, req, res) {
    // Remove headers that can block framing
    if (proxyRes.headers) {
      delete proxyRes.headers['x-frame-options'];
      delete proxyRes.headers['content-security-policy'];
      delete proxyRes.headers['content-security-policy-report-only'];
    }

    // Tidy Set-Cookie headers so cookies look like they come from this origin
    const setCookie = proxyRes.headers && proxyRes.headers['set-cookie'];
    if (setCookie && Array.isArray(setCookie)) {
      const newCookies = setCookie.map((cookie) => {
        // Remove Domain=... so cookie will default to this proxy host
        cookie = cookie.replace(/; ?Domain=[^;]+/i, '');
        // Replace SameSite=Strict/Lax with None
        cookie = cookie.replace(/; ?SameSite=(Lax|Strict)/i, '; SameSite=None');
        if (!/; ?SameSite=/i.test(cookie)) cookie += '; SameSite=None';
        // Ensure Secure is present (modern browsers require Secure for SameSite=None)
        if (!/; ?Secure/i.test(cookie)) cookie += '; Secure';
        return cookie;
      });
      proxyRes.headers['set-cookie'] = newCookies;
    }
  },
  onError(err, req, res) {
    res.status(500).send('Proxy error: ' + err.message);
  }
}));

app.listen(PORT, () => {
  console.log(`Dev proxy server listening: http://localhost:${PORT}`);
  console.log('Open http://localhost:' + PORT + '/index.html');
});
