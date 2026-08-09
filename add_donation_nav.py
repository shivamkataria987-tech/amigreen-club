import os

html_files = [f for f in os.listdir('.') if f.endswith('.html')]

for file_path in html_files:
    with open(file_path, 'r', encoding='utf-8') as file:
        content = file.read()
        
    original = content
        
    if file_path == 'donation.html':
        # Replace the entire unordered list block because donation.html is completely missing the full site nav layout
        import re
        content = re.sub(
            r'<ul class="nav-links">.*?</ul>',
            """<ul class="nav-links" id="nav-links">
      <li><a href="index.html">Home</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="events.html">Events</a></li>
      <li><a href="gallery.html">Gallery</a></li>
      <li><a href="donation.html" style="font-weight:700;">Donate</a></li>
      <li><a href="contact.html">Contact Us</a></li>
      <li><a href="login.html" class="btn">Login/Signup</a></li>
    </ul>""",
            content,
            flags=re.DOTALL
        )
    else:
        # 1. Update Header Nav
        content = content.replace(
            '      <li><a href="gallery.html">Gallery</a></li>',
            '      <li><a href="gallery.html">Gallery</a></li>\n      <li><a href="donation.html">Donate</a></li>'
        )
        # 2. Update Footer Nav
        # Case 1: with inline style
        content = content.replace(
            '          <li><a href="gallery.html" style="color:var(--accent);">Gallery</a></li>',
            '          <li><a href="gallery.html" style="color:var(--accent);">Gallery</a></li>\n          <li><a href="donation.html" style="color:var(--accent);">Donate</a></li>'
        )
        # Case 2: without inline style
        content = content.replace(
            '          <li><a href="gallery.html">Gallery</a></li>',
            '          <li><a href="gallery.html">Gallery</a></li>\n          <li><a href="donation.html">Donate</a></li>'
        )
        
    if original != content:
        with open(file_path, 'w', encoding='utf-8') as file:
            file.write(content)
        print(f"Updated {file_path}")
