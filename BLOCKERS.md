# Blockers

Things that could not be completed after at least three attempts.

## 1. Continuous deploys from GitHub are not linked

**Status:** open. The site itself is deployed at https://kestrel-1f7462.netlify.app; only the automatic deploy-on-push link is missing.

**What was tried**

1. `netlify init --git-remote-name origin` with no terminal attached. The CLI answered that project setup asks questions and there is no terminal to answer them in, so it skipped the Git step.
2. `netlify sites:create` has no flag that connects a repository without prompts.
3. Checked the site through the Netlify API afterwards: no repository is attached.

Connecting a repository makes Netlify ask for access to your GitHub account, which has to be approved by you.

**To finish it**

Run this in a real terminal and follow the prompts (choose the existing project `kestrel-1f7462`):

```bash
cd ~/kestrel-site && npx netlify-cli init
```

Or in the Netlify dashboard: Project configuration, Build and deploy, Link repository. Until then, deploy by hand with `npx netlify-cli deploy --build --prod`.

## Resolved

- **Netlify deploy (CLI not signed in).** Resolved once you ran `netlify login`. The site was created as `kestrel-1f7462` and deployed with `netlify deploy --build --prod`.
