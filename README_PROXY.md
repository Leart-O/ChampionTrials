Local proxy instructions for embedding wonderplan.ai

What this does
- Serves your site files from the project root and proxies requests under `/proxy/*` to `https://wonderplan.ai/*`.
- Rewrites response headers to remove frame-blocking headers and adjusts Set-Cookie attributes so cookies appear to come from your origin (for local testing only).

Important notes / caveats
- This is a local dev demo. Running a proxy like this in production may violate the remote provider's Terms of Service. Check before using publicly.
- Modern browsers require `SameSite=None; Secure` for third-party cookies; `Secure` requires HTTPS. For full cookie support you may need to run the proxy over HTTPS (use `mkcert`, `ngrok`, or similar).
- Some providers perform origin checks, token binding, or other anti‑tamper checks; this proxy may not bypass those.

Run locally (Windows PowerShell)

1) Install dependencies:

```powershell
cd C:\xampp\htdocs\ChampionTrials
npm install
```

2) Start the proxy server:

```powershell
npm start
```

3) Open the site in your browser:

```text
http://localhost:3000/index.html
```

The page's iframe now loads `http://localhost:3000/proxy/v2/trip-planner` which the proxy forwards to `https://wonderplan.ai/v2/trip-planner`.

If login still doesn't persist, try:
- Running the server over HTTPS (ngrok or mkcert) so cookies with `Secure` are accepted.
- Inspecting DevTools -> Console/Network for blocked cookies or CSP/frame-ancestors messages.

If you want, I can:
- Help configure HTTPS locally with `mkcert`.
- Implement more aggressive HTML/JS rewriting for absolute URLs.
- Build a minimal auth token flow if the provider supports tokens/postMessage.
