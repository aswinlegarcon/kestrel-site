# Blockers

Things that could not be completed after at least three attempts.

## 1. Netlify deploy: the CLI is not signed in

**Status:** not deployed. Everything else for the deploy is ready.

**What was tried**

1. `netlify status` and `netlify sites:list` (through `npx netlify-cli`, version 27.31.0). Both answer "Not logged in" / "Authentication required".
2. Looked for an existing session: `~/.config/netlify/config.json` holds only a CLI id and a telemetry flag, with no user or token, and no `NETLIFY_AUTH_TOKEN` is set in the environment.
3. `netlify login` is the only remaining route. It opens a browser page where the account owner must approve access for the CLI. That is an authorisation on your Netlify account, so it was left for you, as you asked ("if Netlify cannot be accessible, leave that part alone").

No other host was used in its place.

**To finish it (about two minutes)**

```bash
cd ~/kestrel-site
npx netlify-cli login
npx netlify-cli sites:create --name kestrel-$(openssl rand -hex 3)
npx netlify-cli deploy --build --prod
```

`netlify.toml` already sets the build command, the publish folder, the SPA redirect, security headers and cache headers. The build reads Netlify's `URL` variable, so canonical links, Open Graph tags, `sitemap.xml` and `robots.txt` pick up the live address by themselves.

For continuous deploys from GitHub, link the repository in the Netlify dashboard (Site configuration, Build and deploy, Link repository) or run `npx netlify-cli init` and choose the existing site.

After the first deploy, put the live URL at the top of `README.md` where it currently says "not deployed yet".
