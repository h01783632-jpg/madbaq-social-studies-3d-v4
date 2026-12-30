import urllib.request
from playwright.sync_api import sync_playwright

BASE = "http://localhost:8080"

# 1. Verify HTTP 206 Partial Content Byte-Range streaming
for vid in ["/assets/video/intro.mp4", "/assets/video/intro.webm"]:
    req = urllib.request.Request(BASE + vid, headers={"Range": "bytes=0-1023"})
    with urllib.request.urlopen(req) as resp:
        assert resp.status == 206, f"Expected 206 for {vid}, got {resp.status}"
        cr = resp.headers.get("Content-Range", "")
        assert cr.startswith("bytes 0-1023/"), f"Bad Content-Range: {cr}"
        data = resp.read()
        assert len(data) == 1024, f"Expected 1024 bytes, got {len(data)}"
        print(f"206 Partial Content OK for {vid}: {cr}")

# 2. Playwright Desktop & Mobile verification
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)

    # Desktop 1366x768
    ctx = browser.new_context(viewport={"width": 1366, "height": 768})
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
    page.on("console", lambda m: errors.append(f"console.{m.type}: {m.text}") if m.type == "error" else None)

    page.goto(BASE, wait_until="networkidle")
    assert page.locator("#intro-theater").is_visible(), "Intro theater should be visible on first load"
    page.screenshot(path="/home/antigravity/madbaq-v4/verify_desktop_intro.png")

    # Play video
    page.click("#btn-play-intro")
    page.wait_for_timeout(800)
    paused = page.evaluate("document.getElementById('intro-video').paused")
    print("Video playing after click (paused=False expected):", paused)

    # Skip via Escape
    page.keyboard.press("Escape")
    page.wait_for_timeout(800)
    assert not page.locator("#intro-theater").is_visible(), "Intro theater should close on Escape"

    # Check Lobby elements
    title_text = page.locator(".school-main-title").inner_text()
    assert "مدرسة الشهيد أحمد محمد المدبق للتعليم الأساسي" in title_text
    assert page.locator("#globe-3d").is_visible()
    page.screenshot(path="/home/antigravity/madbaq-v4/verify_desktop_lobby.png")

    # Open Badges modal
    page.click("#btn-badges-open")
    page.wait_for_timeout(300)
    assert page.locator("#dlg-badges").evaluate("el => el.open")
    page.keyboard.press("Escape")

    # Mobile 390x844
    mctx = browser.new_context(viewport={"width": 390, "height": 844})
    mpage = mctx.new_page()
    mpage.on("pageerror", lambda e: errors.append(f"mobile pageerror: {e}"))
    mpage.goto(BASE, wait_until="networkidle")
    mpage.click("#btn-skip-intro")
    mpage.wait_for_timeout(800)
    overflow = mpage.evaluate("document.documentElement.scrollWidth > window.innerWidth + 2")
    print("Mobile horizontal overflow:", overflow)
    mpage.screenshot(path="/home/antigravity/madbaq-v4/verify_mobile_lobby.png")

    browser.close()
    assert len(errors) == 0, f"Console/Page errors: {errors}"
    print("Playwright Desktop & Mobile verification: 0 errors, ALL PASSED!")
