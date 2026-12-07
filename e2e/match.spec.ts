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

  const left = page.getByRole("group", { name: "Left start" });
  const right = page.getByRole("group", { name: "Right start" });
  // Each list holds only its own side's Autos; NoCross on both is where it starts.
  await expect(left.getByRole("button", { name: /^L-/ }).first()).toBeVisible();
  await expect(left.getByRole("button", { name: /^R-/ })).toHaveCount(0);
  await expect(right.getByRole("button", { name: /^L-/ })).toHaveCount(0);
  await expect(left.getByRole("button", { name: "L-NoCross" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(
    right.getByRole("button", { name: "R-NoCross" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("contact")).toHaveText("No contact all AUTO.");
  await expect(
    page.getByRole("region", { name: "What happens" }),
  ).toContainText(/TIP 1 seen at \d+\.\d s/);
  await expect(page.getByTestId("source")).toContainText("biobuzz master");

  // A TIP that misses: what it comes to is listed before it is tried, and setting it shows the
  // match as it goes then, beside the plan; the link carries it.
  const tip1 = page
    .getByRole("region", { name: "If a TIP misses" })
    .getByRole("group", { name: "TIP 1" });
  await expect(tip1).toContainText("preloads");
  await expect(tip1).toContainText(/Misses → (same as the plan|no contact|contact at)/);
  await expect(page.getByTestId("planned")).toHaveCount(0);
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
  await right.getByRole("button", { name: "R-LeftUnderHive" }).click();
  await expect(page.getByTestId("contact")).toHaveText(/^Contact at \d+\.\d s/);
  await expect(page).toHaveURL(/#l=l-no-cross\.pp&r=r-left-under-hive\.pp$/);

  // Play runs the clock; the link opens on the same pair.
  await page.getByRole("button", { name: "Play" }).click();
  await expect(page.getByTestId("clock")).not.toHaveText("0.0 s");
  await page.reload();
  await expect(
    right.getByRole("button", { name: "R-LeftUnderHive" }),
  ).toHaveAttribute("aria-pressed", "true");

  expect(outside.filter((u) => !u.startsWith("data:"))).toEqual([]);
  expect(errors).toEqual([]);
});
