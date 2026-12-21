// Deployment origin + base path for the site.
//
// The site deploys to GitHub Pages under the custom domain gameplane.net
// (public/CNAME, Pages settings), so it is served from the root. Unset
// CUSTOM_DOMAIN to go back to the project-page path /website.
const CUSTOM_DOMAIN: string | undefined = "https://gameplane.net";

export const SITE = CUSTOM_DOMAIN ?? "https://gameplanepanel.github.io";
export const BASE = CUSTOM_DOMAIN ? "/" : "/website";

export const GITHUB_URL = "https://github.com/GameplanePanel/Gameplane";
// This site's own repository, used for "Edit this page" links.
export const WEBSITE_REPO_URL = "https://github.com/GameplanePanel/website";
export const VERSION = "v0.6.3";

// The dashboard demo: Gameplane's web/ built with `npm run build:demo` from the
// commit in demo/gameplane-ref (scripts/build-demo.sh), served under this path.
// The demo build bakes the path in, so a change here also needs
// GAMEPLANE_DEMO_BASE in scripts/build-demo.sh.
export const DEMO_PATH = "/demo/";
