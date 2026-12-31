import { test, expect } from "@playwright/test";
// Serve the root on port 54873 or supply the full preview URL including its trailing slash.
const url = process.env.FM_PREVIEW_URL ?? "http://127.0.0.1:54873/";
for (const width of [320, 390, 820, 1280]) {
  test("Collection and garment comparison at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(url);
    await expect(
      page.getByRole("heading", { name: "One price. Every size." }),
    ).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
    const widthCheck = async () =>
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    await widthCheck();
    await expect(
      page.getByRole("heading", { name: "Founder’s Edition" }),
    ).toBeVisible();
    await expect(page.locator(".pieces article")).toHaveCount(3);
    await expect(page.locator(".pieces img")).toHaveCount(3);
    await expect(page.locator(".pieces [data-view]")).toHaveCount(0);
    await expect(page.locator("#offset .plate")).toBeInViewport();
    await page.getByRole("link", { name: "Explore OFFSET" }).click();
    const back = page.getByRole("button", { name: "Back", exact: true });
    await back.click();
    await expect(back).toHaveAttribute("aria-pressed", "true");
    await expect(page).toHaveURL(/offset.html.*view=2/);
    const photo = page.getByRole("button", { name: "Enlarge Back view" });
    await photo.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.locator("img")).toHaveAttribute(
      "src",
      /offset-back.svg/,
    );
    await page.keyboard.press("ArrowRight");
    await expect(dialog.locator("img")).toHaveAttribute(
      "src",
      /offset-open.webp/,
    );
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("button", { name: "Enlarge Open view" }),
    ).toBeFocused();
    await widthCheck();
    const fit = page.locator(".fit-views");
    await expect(fit).toHaveJSProperty("open", false);
    await fit.locator("summary").click();
    await expect(
      page
        .getByRole("group", { name: "Illustrated sizes and poses" })
        .getByRole("button"),
    ).toHaveText(["S", "L", "3XL", "5XL"]);
    await page.getByRole("link", { name: "Compare a hoodie you own" }).click();
    await expect(page).toHaveURL(/fit\/\?cut=offset&view=3/);
    await widthCheck();
    const btn = (name: string) =>
      page.getByRole("button", { name, exact: true });
    await btn("Find my size").click();
    await expect(page.getByRole("alert")).toBeVisible();
    await btn("RELAY Carbon Pullover hoodie").click();
    const chest = page.getByRole("textbox", { name: "Chest width in" });
    await chest.fill("23");
    await page.getByRole("checkbox").check();
    await page.reload();
    await expect(chest).toHaveValue("23");
    await expect(page).toHaveURL(/fit\/\?cut=relay$/);
    await btn("Try example measurements").click();
    await btn("Centimetres").click();
    await btn("Find my size").click();
    await expect(page.getByRole("heading", { name: "Try L" })).toBeVisible();
    await expect(page.getByText(/0.64 cm wider/)).toBeVisible();
    await btn("Inches").click();
    await expect(page.getByText(/0.25 in wider/)).toBeVisible();
    await btn("Restore my measurements").click();
    await expect(chest).toHaveValue("23");
    for (const [idx, val] of ["29", "28.75", "26.5", "34"].entries())
      await page.getByRole("textbox").nth(idx).fill(val);
    await btn("Find my size").click();
    await expect(
      page.getByRole("heading", { name: "No close match" }),
    ).toBeVisible();
    await expect(page.getByText(/3.25 in shorter in the front/)).toBeVisible();
    await btn("Recheck front length").click();
    await expect(
      page.getByRole("textbox", { name: "Front length in" }),
    ).toBeFocused();
    await btn("Find my size").click();
    await btn("OFFSET Zip-up hoodie").click();
    await expect(page.getByText("OFFSET comparison")).toBeVisible();
    await btn("Size chart").click();
    await expect(page.getByRole("dialog")).toContainText("5XL");
    await page.keyboard.press("Escape");
    await page.getByRole("link", { name: "Exchange terms" }).click();
    await expect(page.getByText(/within 21 days/)).toBeVisible();
  });
}

for (const width of [320, 1280]) {
  test(
    "Campaign portraits preserve garment and fit views at " + width,
    async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(url);
      await expect(page.locator("#editions .verse em")).toHaveText(
        "We gave it to the dead.",
      );
      await expect(page.locator("#editions")).toContainText(
        "50 numbered pieces",
      );
      await expect(page.locator("#editions .edition")).toHaveCount(0);
      await page.getByRole("link", { name: "Explore RELAY Carbon" }).click();
      await page.getByRole("button", { name: "Hood up", exact: true }).click();
      await expect(page.locator(".enlarge img")).toHaveAttribute(
        "src",
        /relay-passage/,
      );
      await expect(
        page.getByRole("button", { name: "Hood up", exact: true }),
      ).toHaveAttribute("aria-pressed", "true");
      await expect(
        page.evaluate(() => document.documentElement.scrollWidth),
      ).resolves.toBeLessThanOrEqual(width);
      await page.locator(".fit-views summary").click();
      await page.getByRole("button", { name: "S", exact: true }).click();
      await expect(page.locator(".enlarge img")).toHaveAttribute(
        "src",
        /relay-study-fit-4/,
      );
      await page.goto(url + "smoke.html");
      const thumbnails = page.locator(".views button");
      await expect(thumbnails).toHaveCount(4);
      await expect(page.locator(".views")).toHaveText("");
      await expect(page.locator("body")).not.toContainText(
        /\bAI\b|portrait|styling study/i,
      );
      await expect(page.locator(".gallery-note")).toHaveClass(/sr-only/);
      await expect(page.locator(".verse")).toHaveText(
        "They searched the living for the map. We gave it to the dead.",
      );
      await expect(page.getByText(/50 numbered pieces/)).toBeVisible();
      await expect(page.locator(".enlarge img")).toHaveAttribute(
        "src",
        /smoke-tour/,
      );
      await page
        .getByRole("button", { name: "Platinum hair", exact: true })
        .click();
      await expect(page.locator(".enlarge img")).toHaveAttribute(
        "src",
        /smoke-passage/,
      );
      await page
        .getByRole("button", { name: "Amber line", exact: true })
        .click();
      await expect(page.locator(".enlarge img")).toHaveAttribute(
        "src",
        /smoke.webp/,
      );
      await expect(page).toHaveURL(/smoke.html.*view=3/);
      await page.locator(".enlarge").click();
      await expect(page.locator(".count")).toHaveText("04 / 04");
      await page.keyboard.press("ArrowRight");
      await expect(page.locator(".count")).toHaveText("01 / 04");
      await page.keyboard.press("Escape");
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    },
  );
}

for (const width of [320, 390, 820, 1440]) {
  test(
    "The Key campaign, detail and shared views at " + width,
    async ({ page }) => {
      await page.setViewportSize({ width, height: 856 });
      await page.goto(url + "founder.html");
      await expect(page.locator(".gate h1")).toHaveText("Founder’s Edition");
      await expect(page.locator(".gate .verse em")).toHaveText(
        "We still had to find each other.",
      );
      await expect(page.locator(".gate img")).toHaveAttribute(
        "src",
        /founder-gate/,
      );
      await expect(page.locator(".enlarge img")).toHaveAttribute(
        "src",
        /founder-front/,
      );
      await expect(page.locator("body")).not.toContainText(
        /\bcross(es)?\b|bullet[ -]?(proof|resistant)|ballistic[ -](protection|resistance)|untested|protective rating/i,
      );
      const checkWidth = async () =>
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
      await checkWidth();
      await page.getByRole("link", { name: "The Key", exact: true }).click();
      await expect(page).toHaveURL(/founder.html#key$/);
      await page.getByRole("button", { name: "The Key", exact: true }).click();
      await expect(page).toHaveURL(/founder.html\?view=1#key$/);
      await page.reload();
      await expect(page.locator(".enlarge img")).toHaveAttribute(
        "src",
        /founder-key.webp/,
      );
      await page.locator(".enlarge").click();
      await page.keyboard.press("ArrowRight");
      await expect(page.getByRole("dialog").locator("img")).toHaveAttribute(
        "src",
        /founder-back/,
      );
      await page.keyboard.press("Escape");
      await expect(page.locator(".views button")).toHaveCount(3);
      await expect(page.locator("#details")).toContainText("Faraday sleeve");
      await expect(page.locator("#details")).toContainText(
        "programmable NFC tag",
      );
      await expect(page.locator("#weave")).toContainText(
        "inner layer made of ballistic fibre for both front panels",
      );
      const detail = page.getByRole("link", { name: "Enlarge inside pocket" });
      await detail.click();
      const opened = page.getByRole("dialog");
      await expect(opened.locator("img")).toHaveAttribute(
        "src",
        /founder-pocket/,
      );
      await page.keyboard.press("ArrowRight");
      await expect(opened.locator("img")).toHaveAttribute(
        "src",
        /founder-cuff/,
      );
      await page.keyboard.press("ArrowRight");
      await expect(opened.locator("img")).toHaveAttribute(
        "src",
        /founder-weave/,
      );
      await expect(opened.locator(".count")).toHaveText("05 / 05");
      for (const image of ["founder-vent", "founder-hem"]) {
        await page.keyboard.press("ArrowRight");
        await expect(opened.locator("img")).toHaveAttribute(
          "src",
          "images/" + image + ".webp",
        );
      }
      await page.keyboard.press("Escape");
      await expect(detail).toBeFocused();
      await expect(page.locator(".enlarge img")).toHaveAttribute(
        "src",
        /founder-back/,
      );
      await expect(page).toHaveURL(/founder.html\?view=2#key$/);
      await expect(page.locator(".commission-price")).toContainText(
        "$5,000 USD",
      );
      await page.getByRole("link", { name: "Commission", exact: true }).click();
      await expect(page.locator(".commission-price")).toBeInViewport();
      await expect(page.locator(".serials")).toContainText("FM-0001 · FM-0002");
      await expect(page.locator(".serials")).toHaveCSS("font-size", "14px");
      await expect(page.locator("#register-title")).toHaveText("Made for one.");
      await checkWidth();
    },
  );
  test("Reflective route and garment record at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(url + "founder.html");
    await page.getByRole("link", { name: "Try the flash" }).click();
    await expect(page).toHaveURL(/founder\.html#flash$/);
    const figure = page.locator("#reflection");
    const flash = page.getByRole("button", { name: "Fire flash" });
    const hip = page.getByRole("button", { name: "To hip" });
    const tape = page.getByRole("button", { name: "On tape" });
    await expect(figure).toBeInViewport({ ratio: 0.7 });
    await expect(flash).toBeInViewport();
    await expect(figure.locator(".reflected")).toBeHidden();
    await flash.click();
    await expect(figure.locator(".reflected")).toBeVisible();
    await expect(figure.locator(".to-hip")).toBeVisible();
    await expect(figure.locator(".on-tape")).toBeHidden();
    await expect(figure.locator("figcaption")).toHaveText("Flash / To hip");
    await tape.click();
    await expect(tape).toHaveAttribute("aria-pressed", "true");
    await expect(hip).toHaveAttribute("aria-pressed", "false");
    await expect(figure.locator(".to-hip")).toBeHidden();
    await expect(figure.locator(".on-tape")).toBeVisible();
    await expect(figure.locator("figcaption")).toHaveText("Flash / On tape");
    await page.getByRole("button", { name: "Turn flash off" }).press("Enter");
    await expect(figure.locator(".reflected")).toBeHidden();
    await expect(figure.locator("figcaption")).toHaveText("Ambient / On tape");
    await hip.click();
    await flash.press("Space");
    const record = page.getByRole("button", { name: "Open the sample record" });
    await record.click();
    const modal = page.getByRole("dialog", { name: "FM-0001" });
    await expect(modal).toContainText("Woven para-aramid");
    await expect(modal).toContainText("Key, Spine and Token");
    await expect(modal).toContainText("Matching pieces");
    await expect(modal.getByText("FM-0001", { exact: true })).toHaveCount(1);
    await expect(modal).toContainText("Repairs");
    await expect(modal.locator("img")).toHaveAttribute("src", /founder-key/);
    await modal.getByRole("button", { name: "Close record" }).click();
    await expect(record).toBeFocused();
    await record.click();
    await page.keyboard.press("Escape");
    await expect(modal).toBeHidden();
    await expect(figure.locator("figcaption")).toHaveText("Flash / To hip");
    await expect(page).toHaveURL(/founder\.html#flash$/);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  });
}

for (const width of [320, 390, 820, 1280]) {
  test("Jewellery and the Passage gallery at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(url);
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Jewellery" })
      .click();
    await expect(
      page.getByRole("heading", { name: "Passage" }),
    ).toBeInViewport();
    for (const selector of ["#jewellery", ".pendant"]) {
      await expect(
        page.locator(selector + " .passage-price strong"),
      ).toHaveText("$645 USD");
      await expect(page.locator(selector + " .passage-price span")).toHaveText(
        "Sterling silver box chain included",
      );
      if (selector === "#jewellery")
        await page.getByRole("link", { name: "Discover Passage" }).click();
    }
    await expect(page).toHaveURL(/passage\.html$/);
    await expect(page.locator(".enlarge img")).toHaveAttribute(
      "src",
      /passage-front\.webp$/,
    );
    await page.getByRole("button", { name: "Reverse", exact: true }).click();
    await expect(page).toHaveURL(/passage\.html\?view=1$/);
    await page.reload();
    await page.getByRole("button", { name: "Enlarge Reverse view" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.locator("img")).toHaveAttribute(
      "src",
      /passage-reverse\.webp$/,
    );
    await dialog.getByRole("button", { name: "Next view" }).click();
    await expect(dialog.locator("img")).toHaveAttribute(
      "src",
      /passage-worn\.webp$/,
    );
    await page.keyboard.press("Escape");
    await expect(page).toHaveURL(/passage\.html\?view=2$/);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await page
      .getByRole("link", { name: "Reveal the route on the coat" })
      .click();
    await expect(
      page.getByRole("button", { name: "Fire flash" }),
    ).toBeInViewport();
  });
}

for (const width of [390, 1280]) {
  test("The Foundry and on-demand film at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    const clips: string[] = [];
    page.on("request", (r) => {
      if (new URL(r.url()).pathname.endsWith(".mp4")) clips.push(r.url());
    });
    await page.goto(url + "founder.html#film");
    await expect(
      page.getByRole("heading", { name: "Three pieces. One melt. One owner." }),
    ).toBeInViewport();
    const screening = page.getByRole("link", {
      name: "Play The Way Out, 24 seconds",
    });
    await expect(screening).toBeInViewport();
    expect(clips).toEqual([]);
    const cinema = page.getByRole("dialog", { name: "The Way Out" });
    const player = page.locator("#cinema video");
    const file =
      width < 844 ? "the-way-out-portrait.mp4?v=2" : "the-way-out.mp4?v=2";
    await screening.click();
    await expect(cinema).toBeVisible();
    await expect(player).toHaveJSProperty(
      "src",
      new URL("film/" + file, url).href,
    );
    await expect(player.locator('track[kind="captions"]')).toHaveAttribute(
      "src",
      "film/the-way-out.vtt?v=2",
    );
    // Some open-source Chromium builds omit H.264 and AAC.
    if (
      await player.evaluate((v: HTMLVideoElement) =>
        v.canPlayType('video/mp4; codecs="avc1.64001f, mp4a.40.2"'),
      )
    ) {
      await expect
        .poll(() => player.evaluate((v: HTMLVideoElement) => v.currentTime))
        .toBeGreaterThan(0);
      await expect(player).toHaveJSProperty("duration", 24);
    }
    await page.keyboard.press("Escape");
    await expect(cinema).toBeHidden();
    await expect(screening).toBeFocused();
    await expect(player).toHaveJSProperty("paused", true);
    await expect(player).not.toHaveAttribute("src", /.+/);
    await page.getByRole("link", { name: "Play film", exact: true }).click();
    await cinema.getByRole("button", { name: "Close film" }).click();
    await expect(cinema).toBeHidden();
    await expect(page).toHaveURL(/founder\.html#film$/);
    expect(clips.every((clip) => clip.endsWith("/" + file))).toBe(true);
  });
}
