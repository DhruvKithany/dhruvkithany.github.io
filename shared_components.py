"""
shared_components.py
Single Source of Truth for shared head assets, header, and footer.
Used by build_site.py and build_writing.py.
"""


def get_shared_head_assets(prefix="", css_version="12.0"):
    return f"""  <link rel="preload" href="{prefix}assets/fonts/hack/hack-regular.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="{prefix}assets/css/style.css?v={css_version}">
  <script>
    (function () {{
      try {{
        var t = localStorage.getItem('theme');
        if (!t && window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {{
          t = 'light';
        }}
        if (t === 'light') {{
          document.documentElement.setAttribute('data-theme', 'light');
        }}
      }} catch (e) {{}}
    }})();
  </script>"""


def get_shared_nav(prefix=""):
    return f"""    <nav class="nav-links" aria-label="Main Navigation">
      <a href="{prefix}index.html#work" class="nav-link">Work</a>
      <a href="{prefix}experience.html" class="nav-link">Experience</a>
      <a href="{prefix}writing.html" class="nav-link">Writing</a>
      <a href="{prefix}Dhruv_Kithany_Resume__Website.pdf" class="nav-link" target="_blank" rel="noopener noreferrer">Resume</a>
    </nav>"""


def get_shared_controls():
    return """    <button type="button" class="header-btn" id="theme-toggle" aria-label="Toggle color theme">light</button>"""


def get_shared_header(prefix=""):
    return f"""  <header class="site-header" id="site-header" role="banner">
    <div class="nav-container">
      <a href="{prefix}index.html" class="site-logo" aria-label="Dhruv Kithany Home">dhruv_kithany</a>
{get_shared_nav(prefix)}
{get_shared_controls()}
    </div>
  </header>"""


def get_shared_modal(prefix=""):
    return ""


def get_shared_footer(prefix=""):
    return f"""  <footer class="site-footer" role="contentinfo">
    <div class="footer-inner">
      <p class="footer-line">Dhruv Kithany, 2026</p>
      <p class="footer-line">
        <a href="mailto:kithany@wisc.edu" class="footer-link">kithany@wisc.edu</a>
        <a href="https://github.com/dhruvkithany" class="footer-link" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://linkedin.com/in/dhruvkithany" class="footer-link" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://github.com/dhruvkithany/dhruvkithany.github.io" class="footer-link" target="_blank" rel="noopener noreferrer">Source</a>
      </p>
    </div>
  </footer>"""
