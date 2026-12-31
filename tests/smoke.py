import os
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.getenv('CHROME_PATH'))
    errors = []
    for w in [320, 375, 390, 412, 768, 1024, 1440, 1920]:
        t = b.new_page(viewport={'width': w, 'height': 844}, reduced_motion='reduce', permissions=['clipboard-read', 'clipboard-write'])
        t.set_default_timeout(3000)
        t.on('pageerror', lambda e: errors.append(str(e)))
        t.on('console', lambda e: errors.append(e.text) if e.type == 'error' else None)
        if w == 320:
            t.goto('http://127.0.0.1:5173', wait_until='networkidle')
            assert 'Rajesh' in t.locator('h1').inner_text()
        t.goto('http://127.0.0.1:4173', wait_until='load')
        t.wait_for_selector('h1')
        t.evaluate('document.fonts.ready')
        assert t.evaluate('document.documentElement.scrollWidth<=innerWidth'), w
        if w in [320, 1440]:
            t.locator('.controls .icon').first.click()
            t.reload()
            assert t.locator('html').get_attribute('data-theme') == 'dark'
            t.locator('.controls .icon').first.click()
            for a in t.locator('nav a').all():
                if w < 1000:
                    t.locator('.hamburger').click()
                a.click()
                t.wait_for_timeout(75)
                assert a.get_attribute('aria-current') == 'location', a.inner_text()
                if w < 1000:
                    assert not a.is_visible()
            assert t.locator('#certificates article').count() == 3
            assert 'Build with Codex' in t.locator('#certificates').inner_text()
            assert 'Cyber Smart AI Prime' in t.locator('#certificates').inner_text()
            assert 'Python Full Course' in t.locator('#certificates').inner_text()
            for i, d in enumerate(t.locator('.action').all()):
                d.focus()
                t.keyboard.press('Enter')
                box = t.locator('dialog[open]')
                box.wait_for()
                t.wait_for_timeout(190)
                assert box.locator('img').evaluate('i=>i.complete&&i.naturalWidth>0')
                assert t.evaluate('document.activeElement.closest("dialog")!==null')
                if i >= 4:
                    box.get_by_label('Zoom in').click()
                    assert box.locator('output').text_content() == '150%'
                    box.get_by_label('Zoom out').click()
                    box.get_by_label('Fit certificate').click()
                t.keyboard.press('Escape')
                box.wait_for(state='hidden')
                assert d.evaluate('d=>document.activeElement===d')
            for a in t.locator('a[download]').all():
                with t.expect_download() as download:
                    a.click()
                assert download.value.path().read_bytes() == Path('public' + a.get_attribute('href')).read_bytes()
            t.get_by_text('Copy Email').click()
            assert t.evaluate('navigator.clipboard.readText()') == t.locator('#contact a').first.text_content()
            t.get_by_text('Back to top').click()
            assert t.evaluate('scrollY') == 0
            assert t.evaluate('Array.from(document.images).every(i=>i.complete&&i.naturalWidth>0)')
        print(w, 'OK', flush=True)
        t.close()
    assert not errors, errors
