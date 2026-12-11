import { describe, expect, it } from "vitest";
import {
  decodeSend,
  encodeSend,
  SEND_MAX,
  sentName,
} from "../src/partner/send";
import { readInbox } from "../src/partner/inbox";

describe("Send us your Auto", () => {
  it("packs a file and a note and unpacks them as sent", async () => {
    const text = JSON.stringify({
      lines: Array.from({ length: 200 }, (_, i) => ({ x: i, y: i * 2 })),
    });
    const answer = await encodeSend({
      name: "Our Auto.pp",
      note: "park at 25",
      text,
    });
    expect(answer.length).toBeLessThan(SEND_MAX);
    expect(sentName(answer)).toBe("Our Auto.pp");
    expect(await decodeSend(answer)).toEqual({
      name: "Our Auto.pp",
      note: "park at 25",
      text,
    });
  });

  it("refuses a file too big for the form", async () => {
    const noise = Array.from(
      { length: 60000 },
      () => Math.random().toString(36)[2],
    ).join("");
    await expect(
      encodeSend({ name: "big.java", note: "", text: noise }),
    ).rejects.toThrow(/too big/);
  });

  it("lists a sent file in the inbox, packed, by its team, and leaves out team 0", async () => {
    const answer = await encodeSend({
      name: "",
      note: "we only park",
      text: "",
    });
    const csv = [
      "Timestamp,Team Number,Auto Link",
      `12/11/2026 9:00:00,12345,"${answer}"`,
      `12/11/2026 9:01:00,0,"${answer}"`,
      `12/11/2026 9:02:00,777,msftc-send/1 junk`,
    ].join("\n");
    const entries = readInbox(csv);
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({
      team: 12345,
      name: "note",
      hash: "",
      sent: answer,
    });
  });
});
