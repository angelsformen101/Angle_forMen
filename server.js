/**
 * AngelsForMen - Permanent 301 Domain Redirect Server -> https://girls.angelsformen.com
 */
const http = require('http');

const PORT = process.env.PORT || 3000;
const TARGET_ORIGIN = 'https://girls.angelsformen.com';
const EXACT_ROUTES = new Set([
    '/locations/dehradun', '/locations/haldwani', '/locations/mussoorie',
    '/locations/nainital', '/locations/ramnagar', '/locations/rishikesh',
    '/about-us', '/services-directory', '/post-ad', '/contact-us',
    '/client-safety-guide', '/fraud-report', '/terms-of-service', '/privacy-policy'
]);
const CITY_SLUGS = ['dehradun', 'haldwani', 'mussoorie', 'nainital', 'ramnagar', 'rishikesh'];

/** Resolve a permanent 301 destination URL on girls.angelsformen.com for any incoming path. */
function resolveRedirectTarget(pathname) {
    const normalized = decodeURIComponent(pathname || '/').toLowerCase().replace(/\.html$/i, '').replace(/\/+$/, '') || '/';
    if (EXACT_ROUTES.has(normalized)) {
        return TARGET_ORIGIN + normalized;
    }
    for (const city of CITY_SLUGS) {
        if (normalized.includes(city)) {
            return `${TARGET_ORIGIN}/locations/${city}`;
        }
    }
    return `${TARGET_ORIGIN}/`;
}

const server = http.createServer((req, res) => {
    const parsed = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const location = resolveRedirectTarget(parsed.pathname);
    res.writeHead(301, {
        'Location': location,
        'Cache-Control': 'public, max-age=86400'
    });
    res.end();
});

if (require.main === module) {
    server.listen(PORT, () => {
        console.log(`AngelsForMen 301 redirect running at http://localhost:${PORT} -> ${TARGET_ORIGIN}`);
    });
}

module.exports = { server, resolveRedirectTarget };
