"""Show figure PNGs at the size they had on screen.

The figures are captured at twice the screen resolution. Without a width they
would be drawn at twice their size, or stretched to the column width; a width
of half the pixel width keeps them sharp and at the size of the interface.
"""
import posixpath
import re
import struct

IMG = re.compile(r'<img\b[^>]*>')
SRC = re.compile(r'\ssrc="([^"]+\.png)"')


def _png_width(path):
    with open(path, 'rb') as f:
        head = f.read(24)
    if head[:8] != b'\x89PNG\r\n\x1a\n':
        return None
    return struct.unpack('>I', head[16:20])[0]


def on_page_content(html, page, config, files):
    by_url = {f.url: f.abs_src_path for f in files if f.abs_src_path}

    def sized(m):
        tag = m.group(0)
        src = SRC.search(tag)
        if not src or ' width=' in tag or '://' in src.group(1):
            return tag
        url = posixpath.normpath(posixpath.join(posixpath.dirname(page.url + 'x'), src.group(1)))
        path = by_url.get(url)
        width = path and _png_width(path)
        if not width:
            return tag
        return tag[:-1].rstrip('/').rstrip() + f' width="{width // 2}">'

    return IMG.sub(sized, html)
