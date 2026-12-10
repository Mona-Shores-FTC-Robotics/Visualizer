import { expect, test } from "@playwright/test";

// Auto Match Planning's base (match.html), on a phone: our Autos are built in, so the page asks
// nothing of the internet. Every request off this site is refused, and must not be needed.

test.use({ viewport: { width: 390, height: 800 }, hasTouch: true });

test("two of our Autos, one per start, run together with no internet", async ({
  page,
}) => {
  const errors: string[] = [];
  const outside: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route(/^https?:\/\/(?!localhost)/, (route) => {
    outside.push(route.request().url());
    return route.abort();
  });
  await page.goto("/match.html");

  const left = page.getByRole("combobox", { name: "Left / corner start" });
  const right = page.getByRole("combobox", { name: "Right start" });
  // Each list holds only its own side's Autos, then its stand-ins; NoCross on both is where it starts.
  const names = async (select: typeof left) =>
    select.locator("option").allTextContents();
  const lefts = await names(left);
  const rights = await names(right);
  expect(lefts).toContain("L-NoCross");
  expect(lefts.some((n) => /^R-/.test(n))).toBe(false);
  expect(rights.some((n) => /^L-/.test(n))).toBe(false);
  expect([...lefts, ...rights].some((n) => /Clockwise/.test(n))).toBe(false);
  expect(rights).toContain("Launch, park");
  // A partner in the corner is on neither start: offered beside either of ours.
  expect(lefts).toContain("Still");
  expect(rights).toContain("Still");
  await expect(left).toHaveValue("l-no-cross.pp");
  await expect(right).toHaveValue("r-no-cross.pp");
  // The Visualizer's own field: our robot's picture, its CELLs, the timeline beside it.
  await expect(page.getByRole("img", { name: "L-NoCross" })).toBeVisible();
  await expect(
    page.getByRole("slider", { name: /Match timeline/ }),
  ).toBeVisible();
  await expect(page.getByTestId("contact")).toHaveText("No contact all AUTO.");
  await expect(
    page.getByRole("region", { name: "What happens" }),
  ).toContainText(/TIP 1 seen at \d+\.\d s/);
  // Our brand at the top; which biobuzz master the Autos are from is in its tooltip.
  await expect(
    page.getByRole("img", { name: /Ultraviolet 20245 and Infrared 19429/ }),
  ).toBeVisible();
  await expect(page.locator("header")).toHaveAttribute(
    "title",
    /biobuzz master/,
  );

  // A TIP that misses: what it comes to is listed before it is tried, and setting it shows the
  // match as it goes then, beside the plan; the link carries it.
  const tip1 = page
    .getByRole("region", { name: "If a TIP misses" })
    .getByRole("group", { name: "TIP 1" });
  await expect(tip1).toContainText("preloads");
  await expect(tip1).toContainText(
    /Misses → (same as the plan|no contact|contact at)/,
  );
  await expect(page.getByTestId("planned")).toHaveCount(0);
  // A miss that changes nothing is said so in grey, not red: here R-NoCross is not parked in the
  // plan either (TIPS FIRST), so TIP 3 missing is the same as the plan.
  const tip3 = page
    .getByRole("region", { name: "If a TIP misses" })
    .getByRole("group", { name: "TIP 3" });
  await expect(tip3.locator("[data-kind]")).toHaveAttribute(
    "data-kind",
    "same",
  );
  await tip1.getByRole("button", { name: "Misses" }).click();
  await expect(tip1.getByRole("button", { name: "Misses" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.getByTestId("planned")).toContainText("As planned");
  await expect(page).toHaveURL(/&miss=1$/);
  await tip1.getByRole("button", { name: "Lands" }).click();
  await expect(page.getByTestId("planned")).toHaveCount(0);

  // A crossing Auto beside a NoCross one: they touch, and the link names the pair.
  await right.selectOption("r-left-under-hive.pp");
  await expect(page.getByTestId("contact")).toHaveText(/^Contact at \d+\.\d s/);
  await expect(page).toHaveURL(/#l=l-no-cross\.pp&r=r-left-under-hive\.pp$/);

  // Play runs the clock; the link opens on the same pair.
  await page.getByRole("button", { name: "Play" }).click();
  await expect(page.getByTestId("clock")).not.toHaveText("0.0");
  await page.reload();
  await expect(right).toHaveValue("r-left-under-hive.pp");

  expect(outside.filter((u) => !u.startsWith("data:"))).toEqual([]);
  expect(errors).toEqual([]);
});

test("a partner stand-in from biobuzz, its times set to what they say", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route(/^https?:\/\/(?!localhost)/, (route) => route.abort());
  await page.goto("/match.html");

  const right = page.getByRole("combobox", { name: "Right start" });
  await right.selectOption("partners/partner-r-launch-park.pp");
  await expect(
    page.getByRole("region", { name: "What happens" }),
  ).toContainText("Partner: Launch, park");

  // Its wait for its CELL: on a timer at a later time, and the link keeps it.
  const times = page.getByRole("region", { name: "Right stand-in times" });
  const wait = times.getByRole("group", { name: /CELL up/ });
  await wait.getByRole("button", { name: "Timer" }).click();
  await expect(wait.getByRole("button", { name: "Timer" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  const before = await wait.getByTestId("knob-value").innerText();
  await wait.getByRole("button", { name: "Later" }).click();
  await expect(wait.getByTestId("knob-value")).not.toHaveText(before);
  await expect(page).toHaveURL(/&rk=[^&]+:t$/);
  await page.reload();
  await expect(
    page
      .getByRole("region", { name: "Right stand-in times" })
      .getByRole("group", { name: /CELL up/ })
      .getByRole("button", { name: "Timer" }),
  ).toHaveAttribute("aria-pressed", "true");

  // Where they park: slid up the wall, kept in the link.
  const park = times.getByRole("group", { name: "Where they park" });
  await expect(park.getByTestId("park-value")).toHaveText("y 96");
  // Its handle left of the field, beside the wall: dragged up, then nudged with the keys.
  const handle = page.getByRole("slider", { name: /Where .* parks/ });
  const box = (await handle.boundingBox())!;
  const field = (await page.locator(".rail-floor").boundingBox())!;
  const yAt = (y: number) => field.y + field.height * (1 - y / 141.5);
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2, yAt(119), { steps: 5 });
  // While held only the handle moves, showing its y: the look waits for letting go (the pit
  // tablets lagged when every move worked it out again).
  await expect(handle).toHaveText(/1(18|19|20)/);
  await expect(park.getByTestId("park-value")).toHaveText("y 96");
  await page.mouse.up();
  await expect(handle).toHaveText("P");
  await expect(park.getByTestId("park-value")).toHaveText(/y 1(18|19|20)/);
  await handle.focus();
  for (let i = 0; i < 3; i++) await page.keyboard.press("ArrowDown");
  const atNow = Number((await handle.getAttribute("aria-valuenow"))!);
  await expect(park.getByTestId("park-value")).toHaveText(`y ${atNow}`);
  await expect(page).toHaveURL(new RegExp(`&rk=[^&]*park:${atNow}`));

  // Back to one of ours: no stand-in times.
  await right.selectOption("r-no-cross.pp");
  await expect(times).toHaveCount(0);
  expect(errors).toEqual([]);
});

// The pit tablets: one load on Wi-Fi saves the whole page (sw.js saves offline-match.json's list as
// it installs), with no visit to the main Visualizer first; then it opens with no network at all.
test("one load on Wi-Fi saves the page, which then opens with no network", async ({
  page,
  context,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/match.html");
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));

  const list: string[] = await (
    await page.request.get("/offline-match.json")
  ).json();
  expect(list).toContain("./match.html");
  expect(list.some((name) => /^\.\/assets\/.+\.js$/.test(name))).toBe(true);
  expect(list.some((name) => /^\.\/assets\/.+\.css$/.test(name))).toBe(true);
  expect(list.some((name) => /\.woff2$/.test(name))).toBe(true);
  expect(list).toContain("./fields/biobuzz-dark.webp");
  expect(list).toContain("./autos/mona-shores-logo-dark.svg");
  // Every file on it is saved by the first load alone.
  await expect
    .poll(() =>
      page.evaluate(async (files) => {
        const missing: string[] = [];
        for (const file of files)
          if (!(await caches.match(new URL(file, location.href).href)))
            missing.push(file);
        return missing;
      }, list),
    )
    .toEqual([]);

  await context.setOffline(true);
  await page.reload();
  const left = page.getByRole("combobox", { name: "Left / corner start" });
  await expect(left).toHaveValue("l-no-cross.pp");
  await expect(page.getByRole("img", { name: "L-NoCross" })).toBeVisible();
  await expect(page.getByTestId("contact")).toHaveText("No contact all AUTO.");
  // GitHub Pages also serves the page as .../match: offline, that is the saved match.html too.
  await page.goto("/match");
  await expect(left).toHaveValue("l-no-cross.pp");
  expect(errors).toEqual([]);
});
