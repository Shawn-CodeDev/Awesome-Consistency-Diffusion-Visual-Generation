"""Browser regression for the buildless survey page (CPU Slurm allocation)."""
from functools import partial
from http.server import HTTPServer, SimpleHTTPRequestHandler
import json
import os
from pathlib import Path
import socket
import threading

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = Path(os.environ.get("SURVEY_QA_OUTPUT", ROOT.parent / "qa"))


def check(browser, url, papers, width, height):
    context = browser.new_context(viewport={"width": width, "height": height},
                                  reduced_motion="reduce", has_touch=width <= 640,
                                  permissions=["clipboard-read", "clipboard-write"])
    page = context.new_page()
    failed = []
    page.on("pageerror", lambda error: failed.append(str(error)))
    page.on("response", lambda response: failed.append(response.url) if response.status >= 400 else None)
    page.goto(url, wait_until="networkidle")
    assert page.locator(".authors span").count() == 14
    assert page.locator(".affiliations span").count() == 7
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
    page.locator(".hero-art").evaluate("img => img.decode()")
    page.screenshot(path=OUTPUT / f"hero-{width}.png")

    for section in ("#taxonomy", "#framework"):
        page.locator(f"{section} img").scroll_into_view_if_needed()
        page.locator(f"{section} img").evaluate("img => img.decode()")
    status = page.locator("#result-status")
    rows = page.locator(".paper-row")
    expect(status).to_have_text(f"Showing 12 of {len(papers)} papers")
    expect(rows).to_have_count(12)
    page.get_by_role("button", name="Show more papers").click()
    expect(rows).to_have_count(24)

    external = sum(row["primary_relation"] == "External" for row in papers)
    page.get_by_role("link", name="Browse external papers").click()
    expect(page.locator("#paper-relation")).to_have_value("External")
    expect(status).to_have_text(f"Showing 12 of {external} papers")
    assert page.evaluate("location.hash") == "#library"

    image_count = sum(row["primary_relation"] == "External" and "Image" in row["modalities"]
                      for row in papers)
    page.locator("#paper-modality").select_option("Image")
    expect(status).to_have_text(f"Showing 12 of {image_count} papers")
    page.locator("#paper-search").fill("OmniGen2")
    expect(rows.first.locator("h3")).to_contain_text("OmniGen2")
    paper = rows.first.get_by_role("link", name="Paper", exact=True)
    expect(paper).to_have_attribute("href", "https://arxiv.org/abs/2506.18871")
    page.locator("#library").evaluate("node => node.scrollIntoView({block:'start', behavior:'instant'})")
    page.screenshot(path=OUTPUT / f"papers-{width}.png")
    page.locator("#paper-search").fill("nonexistent-paper-test")
    expect(status).to_have_text("No papers match these filters.")

    copy = page.locator("#copy-bibtex")
    copy.click()
    expect(copy).to_have_text("Copied")
    assert page.evaluate("navigator.clipboard.readText()").strip() == (ROOT / "resources/survey_preprint.bib").read_text().strip()
    assert not failed, failed
    context.close()


def main():
    if not os.environ.get("SLURM_JOB_ID") or socket.gethostname().startswith("login"):
        raise RuntimeError("Run browser QA in a compute-node allocation.")
    OUTPUT.mkdir(parents=True, exist_ok=True)
    papers = json.loads((ROOT / "resources/recent_papers.json").read_text())
    with HTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=ROOT)) as server:
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            with sync_playwright() as playwright:
                browser = playwright.chromium.launch(
                    executable_path=os.environ.get("SURVEY_CHROME"),
                    args=["--no-sandbox", "--disable-dev-shm-usage",
                          "--renderer-process-limit=1", "--num-raster-threads=1"])
                for width, height in ((1440, 900), (768, 1024), (390, 844), (320, 800)):
                    check(browser, f"http://127.0.0.1:{server.server_port}/index.html", papers, width, height)
                browser.close()
        finally:
            server.shutdown()
            thread.join()
    print(f"Desktop, tablet and phone: {len(papers)} papers, filters, pagination, figures and citation passed.")


if __name__ == "__main__":
    main()
