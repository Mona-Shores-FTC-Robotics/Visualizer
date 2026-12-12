import { expect, test } from "@playwright/test";

// Auto Match Planning (match.html), at the pit tablets' size (Alcatel 9007T, 600 px wide): our
// Autos are built in, so the page asks nothing of the internet. Every request off this site is
// refused, and must not be needed. Nothing is dragged: times and parks are − and +.

test.use({ viewport: { width: 600, height: 860 }, hasTouch: true });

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
  // A partner from the corner is always the left robot, beside a right-start Auto of ours.
  expect(lefts).toContain("Still");
  expect(rights).not.toContain("Still");
  await expect(left).toHaveValue("l-no-cross.pp");
  await expect(right).toHaveValue("r-no-cross.pp");
  await expect(page.getByRole("img", { name: "L-NoCross" })).toBeAttached();
  await expect(page.locator(".pick")).toHaveAttribute(
    "title",
    /biobuzz master/,
  );
  const what = page.getByRole("region", { name: "What happens" });
  await expect(page.getByTestId("contact")).toHaveText("✓ No contact");
  await expect(what).toContainText(
    /TIP 1\s*R-NoCross preloads · last ball \d+\.\d s/,
  );
  await expect(what).toContainText(/up \d+\.\d s/);
  await expect(what).toContainText(/Park\s*R-NoCross\s*(\d+\.\d s|not parked)/);

  // A TIP set to miss, and back; the link carries it.
  const tip1 = page.getByRole("button", { name: /^TIP 1 / });
  await tip1.click();
  await expect(tip1).toHaveText("TIP 1 misses");
  await expect(page).toHaveURL(/&miss=1$/);
  await tip1.click();
  await expect(tip1).toHaveText("TIP 1 lands");

  // A crossing Auto beside a NoCross one: they touch, and the link names the pair.
  await right.selectOption("r-left-under-hive.pp");
  await expect(page.getByTestId("contact")).toHaveText(
    /^✗ Contact at \d+\.\d s/,
  );
  await expect(page).toHaveURL(/#l=l-no-cross\.pp&r=r-left-under-hive\.pp$/);

  // Play runs the clock; the link opens on the same pair.
  await page.getByRole("button", { name: "Play" }).click();
  await expect(page.getByTestId("clock")).not.toHaveText("0.0 s");
  await page.reload();
  await expect(right).toHaveValue("r-left-under-hive.pp");

  // Nothing to scroll sideways.
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(600);
  expect(outside.filter((u) => !u.startsWith("data:"))).toEqual([]);
  expect(errors).toEqual([]);
});

test("a partner stand-in, its times and park set with − and +", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/match.html");
  const right = page.getByRole("combobox", { name: "Right start" });
  await right.selectOption("partners/partner-r-launch-park.pp");
  const times = page.getByRole("region", { name: "Launch, park: times" });
  await expect(times).toBeVisible();
  const knob = times.getByRole("group").first();
  const before = await knob.getByTestId("knob-value").textContent();
  await knob.getByRole("button", { name: "Later" }).click();
  await expect(knob.getByTestId("knob-value")).not.toHaveText(before!);

  const park = times.getByRole("group", { name: "Where they park" });
  await expect(park.getByTestId("park-value")).toHaveText("y 96");
  await park.getByRole("button", { name: "Park higher" }).click();
  await park.getByRole("button", { name: "Park higher" }).click();
  await expect(park.getByTestId("park-value")).toHaveText("y 100");
  await expect(page).toHaveURL(/&rk=[^&]*park:100/);
  await expect(
    page.getByRole("region", { name: "What happens" }),
  ).toContainText("Partner");

  // Back to one of ours: no stand-in times.
  await right.selectOption("r-no-cross.pp");
  await expect(times).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("our Autos' INIT menus are set as on the Driver Station, and run", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/match.html#l=l-no-cross.pp&r=r-no-cross.pp");
  const what = page.getByRole("region", { name: "What happens" });
  const lMenu = page.getByRole("region", { name: "L-NoCross: INIT menu" });
  const rMenu = page.getByRole("region", { name: "R-NoCross: INIT menu" });

  // The rows the drive team has: the wait's second, the route choice, Endgame.
  const wait = lMenu.getByRole("group", { name: "Gives up waiting for TIP 1" });
  await expect(wait.getByTestId("knob-value")).toHaveText("at 9.0 s");
  await expect(
    rMenu
      .getByRole("group", { name: "Gives up waiting for TIP 2" })
      .getByTestId("knob-value"),
  ).toHaveText("at 20.0 s");
  const cross = lMenu.getByRole("button", { name: "CROSS AND FIX IT" });
  const waitFix = lMenu.getByRole("button", { name: "WAIT FOR PARTNER FIX" });
  await expect(cross).toHaveAttribute("aria-pressed", "true");
  await expect(
    rMenu.getByRole("button", { name: "TIPS FIRST" }),
  ).toHaveAttribute("aria-pressed", "true");

  // TIP 1 misses: the left robot's pick decides what it does, so the look changes with it.
  await page.getByRole("button", { name: /^TIP 1 / }).click();
  const crossing = await what.innerText();
  await waitFix.click();
  await expect(waitFix).toHaveAttribute("aria-pressed", "true");
  await expect(what).not.toHaveText(crossing);
  await expect(page).toHaveURL(/&lp=if%20no%20TIP%201/);

  // The wait's second, later; Endgame on the right robot; the link carries all of it.
  await wait.getByRole("button", { name: "Later" }).click();
  await expect(wait.getByTestId("knob-value")).toHaveText("at 9.5 s");
  await rMenu.getByRole("button", { name: "PARK FIRST" }).click();
  await expect(page).toHaveURL(/&lk=[^&]+:9\.5.*&rp=Endgame/);
  await page.reload();
  await expect(waitFix).toHaveAttribute("aria-pressed", "true");
  await expect(
    rMenu.getByRole("button", { name: "PARK FIRST" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(wait.getByTestId("knob-value")).toHaveText("at 9.5 s");

  // An Auto without rows of its own has no menu.
  await page
    .getByRole("combobox", { name: "Right start" })
    .selectOption("r-right-under-hive.pp");
  await expect(
    page.getByRole("region", { name: "R-RightUnderHive: INIT menu" }),
  ).toHaveCount(0);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(600);
  expect(errors).toEqual([]);
});

test("Launch, park: when it starts launching and when it leaves to park", async ({
  page,
}) => {
  await page.goto("/match.html#l=partners/partner-l-launch-park.pp");
  const times = page.getByRole("region", { name: "Launch, park: times" });
  const what = page.getByRole("region", { name: "What happens" });

  // Launching at a set time on the match clock, not when its CELL is up.
  await times
    .getByRole("button", { name: "tap to set its launch time" })
    .click();
  const launch = times.getByRole("group", { name: "Wait for its CELL up" });
  await expect(launch).toContainText("Starts launching");
  await expect(launch.getByTestId("knob-value")).toHaveText("at 12.0 s");
  await launch.getByRole("button", { name: "Earlier" }).click();
  await expect(launch.getByTestId("knob-value")).toHaveText("at 11.5 s");

  // Leaving for its park: right after its launch until a time is set.
  const leave = times.getByRole("group", { name: "Leaves to park" });
  await expect(leave.getByTestId("leave-value")).toHaveText(/^after launch/);
  const parked = await what.innerText();
  for (let i = 0; i < 6; i++)
    await leave.getByRole("button", { name: "Leaves later" }).click();
  await expect(leave.getByTestId("leave-value")).toHaveText(/^at \d+\.\d s$/);
  await expect(what).not.toHaveText(parked);
  await expect(page).toHaveURL(/&lk=[^&]*leave:/);
  await leave.getByRole("button", { name: "right after its launch" }).click();
  await expect(leave.getByTestId("leave-value")).toHaveText(/^after launch/);
});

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
  await expect(page.getByRole("img", { name: "L-NoCross" })).toBeAttached();
  await expect(page.getByTestId("contact")).toHaveText("✓ No contact");
  // GitHub Pages also serves the page as .../match: offline, that is the saved match.html too.
  await page.goto("/match");
  await expect(left).toHaveValue("l-no-cross.pp");
  expect(errors).toEqual([]);
});
