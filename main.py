from http.server import BaseHTTPRequestHandler, HTTPServer
import os
from urllib.parse import unquote

BASE_DIR = os.path.realpath(os.path.dirname(os.path.abspath(__file__)))

ALLOWED_EXTENSIONS = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.pdf': 'application/pdf',
    '.txt': 'text/plain; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.webmanifest': 'application/manifest+json; charset=utf-8',
}

BLOCKED_FILENAMES = {
    'main.py',
    'design.md',
    'vercel.json',
    'netlify.toml',
}

SECURITY_HEADERS = [
    ('X-Frame-Options', 'DENY'),
    ('X-Content-Type-Options', 'nosniff'),
    ('Referrer-Policy', 'strict-origin-when-cross-origin'),
    ('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()'),
    (
        'Content-Security-Policy',
        "default-src 'self'; "
        "script-src 'self'; "
        "style-src 'self' https://fonts.googleapis.com; "
        "font-src 'self' https://fonts.gstatic.com; "
        "img-src 'self' data:; "
        "connect-src 'self'; "
        "frame-ancestors 'none'; "
        "base-uri 'self'; "
        "object-src 'none'; "
        "form-action 'self';"
    ),
]


def resolve_safe_asset(raw_path: str):
    """
    Strictly validates and resolves a static asset inside BASE_DIR.
    Prevents Path Traversal (LFI), dotfile exposure (.git/.env), and source leaks.
    Returns (status_code, content_type, body_bytes).
    """
    clean_path = unquote((raw_path or '/').split('?')[0].split('#')[0]).strip()
    rel_path = clean_path.lstrip('/')

    if not rel_path:
        rel_path = 'index.html'

    # Reject path traversal segments, backslashes, null bytes, or hidden dotfiles
    normalized = rel_path.replace('\\', '/')
    segments = [seg for seg in normalized.split('/') if seg]
    if (
        '\x00' in rel_path
        or any(seg in ('.', '..') or seg.startswith('.') for seg in segments)
        or (segments and segments[-1].lower() in BLOCKED_FILENAMES)
    ):
        return 404, 'text/plain; charset=utf-8', b'404 Not Found'

    candidate = os.path.realpath(os.path.join(BASE_DIR, *segments))
    try:
        if os.path.commonpath([BASE_DIR, candidate]) != BASE_DIR:
            return 404, 'text/plain; charset=utf-8', b'404 Not Found'
    except ValueError:
        return 404, 'text/plain; charset=utf-8', b'404 Not Found'

    ext = os.path.splitext(candidate)[1].lower()
    if ext not in ALLOWED_EXTENSIONS or not os.path.isfile(candidate):
        return 404, 'text/plain; charset=utf-8', b'404 Not Found'

    try:
        with open(candidate, 'rb') as f:
            data = f.read()
        return 200, ALLOWED_EXTENSIONS[ext], data
    except OSError:
        return 500, 'text/plain; charset=utf-8', b'500 Internal Server Error'


class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        status_code, content_type, data = resolve_safe_asset(self.path)
        self.send_response(status_code)
        self.send_header('Content-Type', content_type)
        self.send_header('Content-Length', str(len(data)))
        for h_key, h_val in SECURITY_HEADERS:
            self.send_header(h_key, h_val)
        self.end_headers()
        self.wfile.write(data)


def app(environ, start_response):
    raw_path = environ.get('PATH_INFO', '/')
    status_code, content_type, body = resolve_safe_asset(raw_path)
    status_Map = {200: '200 OK', 404: '404 Not Found', 500: '500 Internal Server Error'}
    headers = [
        ('Content-Type', content_type),
        ('Content-Length', str(len(body))),
        *SECURITY_HEADERS,
    ]
    start_response(status_Map.get(status_code, '404 Not Found'), headers)
    return [body]


if __name__ == '__main__':
    server = HTTPServer(('127.0.0.1', 8000), handler)
    print('Serving securely on http://127.0.0.1:8000')
    server.serve_forever()
