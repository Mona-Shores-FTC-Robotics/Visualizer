import { expect, test } from "@playwright/test";
import { decodeSend } from "../src/partner/send";

// Run with us: a partner sends a file and a note with their team number; it goes to our form.
test("a partner sends their .pp and a note to our form", async ({ page }) => {
  const posts: { team: string; answer: string }[] = [];
  await page.route("https://docs.google.com/**", async (route) => {
    const body = new URLSearchParams(route.request().postData() ?? "");
    posts.push({
      team: body.get("entry.1253318350") ?? "",
      answer: body.get("entry.1690950498") ?? "",
    });
    await route.fulfill({ status: 200, body: "ok" });
  });
  await page.goto("/with-us.html");
  await expect(
    page.getByRole("heading", { name: "Running Auto with us?" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Plan with us/ }),
  ).toHaveAttribute("href", "match.html");

  const send = page.getByRole("button", { name: "Send" });
  await expect(send).toBeDisabled();
  await page.getByLabel("Team number").fill("12345");
  await page.getByLabel(/Your Auto/).setInputFiles({
    name: "their-auto.pp",
    mimeType: "application/json",
    buffer: Buffer.from('{"lines":[]}'),
  });
  await page.getByLabel(/Or tell us/).fill("we park at 25 s");
  await send.click();
  await expect(page.getByRole("status")).toContainText("Sent their-auto.pp");

  expect(posts).toHaveLength(1);
  expect(posts[0].team).toBe("12345");
  expect(await decodeSend(posts[0].answer)).toEqual({
    name: "their-auto.pp",
    note: "we park at 25 s",
    text: '{"lines":[]}',
  });
});
