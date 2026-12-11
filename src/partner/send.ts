/**
 * "Send us your Auto" (with-us.html): a partner's file, or a note, sent through the same Google Form
 * as the share page's links, in the form's Auto Link answer. The answer holds about 30,000
 * characters (a 45,000-character answer was refused, 11 Dec 2026), so the file goes gzipped and in
 * base64: a Pedro `.pp` of up to about 200 KB fits.
 *
 * An answer is `msftc-send/1 <file name, URI-encoded> <base64 of the gzipped JSON>`, the JSON being
 * `{ name, note, text }`. Anyone can submit the form, so a payload is untrusted: the inbox shows its
 * name and note as text only, and a `.pp` goes through the planning page's own reader.
 */
/** The form (its questions: Team Number, Auto Link), as the share page pre-fills it. */
export const FORM =
  "https://docs.google.com/forms/d/e/1FAIpQLSfVC3cvg-UW4qLBcPC3HufUKP9LTTeLcwltSwo6pkPAhGrW0g/viewform";
/** Where the form's answers are posted. */
export const FORM_RESPONSE = FORM.replace(/viewform$/, "formResponse");
export const TEAM_ENTRY = "entry.1253318350";
export const LINK_ENTRY = "entry.1690950498";

export const SEND_PREFIX = "msftc-send/1 ";
/** The most characters an answer may hold, with room to spare. */
export const SEND_MAX = 29_000;

export interface Sent {
  /** The file's name, or "" for a note alone. */
  name: string;
  /** What they wrote about their Auto, if anything. */
  note: string;
  /** The file's text, or "" for a note alone. */
  text: string;
}

async function pipe(
  bytes: Uint8Array,
  stream: CompressionStream | DecompressionStream,
): Promise<Uint8Array> {
  const out = new Response(
    new Blob([bytes as BlobPart]).stream().pipeThrough(stream),
  );
  return new Uint8Array(await out.arrayBuffer());
}

function toBase64(bytes: Uint8Array): string {
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000)
    s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

function fromBase64(text: string): Uint8Array {
  const s = atob(text);
  const bytes = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i);
  return bytes;
}

/** The form answer for a file or a note. Throws a message a person can read when it is too big. */
export async function encodeSend(sent: Sent): Promise<string> {
  const json = new TextEncoder().encode(JSON.stringify(sent));
  const packed = toBase64(await pipe(json, new CompressionStream("gzip")));
  const answer = `${SEND_PREFIX}${encodeURIComponent(sent.name || "note")} ${packed}`;
  if (answer.length > SEND_MAX)
    throw new Error(
      `${sent.name || "That"} is too big to send this way (about ${Math.round(json.length / 1000)} KB). Show it to us in the pit instead.`,
    );
  return answer;
}

/** A form answer's file name, without unpacking it; null when the answer is not one of ours. */
export function sentName(answer: string): string | null {
  if (!answer.startsWith(SEND_PREFIX)) return null;
  const rest = answer.slice(SEND_PREFIX.length);
  const space = rest.indexOf(" ");
  if (space < 1) return null;
  try {
    return decodeURIComponent(rest.slice(0, space)).slice(0, 120);
  } catch {
    return null;
  }
}

/** A form answer unpacked; throws when it is not one of ours or is damaged. */
export async function decodeSend(answer: string): Promise<Sent> {
  if (sentName(answer) === null) throw new Error("Not a sent Auto.");
  const packed = answer.slice(answer.indexOf(" ", SEND_PREFIX.length) + 1);
  const json = new TextDecoder().decode(
    await pipe(fromBase64(packed), new DecompressionStream("gzip")),
  );
  const v = JSON.parse(json) as Partial<Sent>;
  const str = (x: unknown) => (typeof x === "string" ? x : "");
  return { name: str(v.name), note: str(v.note), text: str(v.text) };
}

/**
 * Submits a team's answer to the form. The form answers across origins with no readable reply
 * (no-cors), so this only fails when the request cannot be made at all.
 */
export async function submitSend(team: number, answer: string): Promise<void> {
  const body = new URLSearchParams({
    [TEAM_ENTRY]: String(team),
    [LINK_ENTRY]: answer,
  });
  await fetch(FORM_RESPONSE, { method: "POST", mode: "no-cors", body });
}
