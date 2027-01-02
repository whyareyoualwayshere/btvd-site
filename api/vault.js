import crypto from "crypto";

export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { code } = req.body || {};
  const expectedHash = process.env.VAULT_HASH;

  if (!code || !expectedHash) {
    return res.status(401).json({ error: "Invalid invite code" });
  }

  const inputHash = crypto
    .createHash("sha256")
    .update(String(code).trim().toLowerCase())
    .digest("hex");

  const valid =
    inputHash.length === expectedHash.length &&
    crypto.timingSafeEqual(Buffer.from(inputHash), Buffer.from(expectedHash));

  if (!valid) {
    return res.status(401).json({ error: "Invalid invite code" });
  }

  return res.status(200).json({
    sol: process.env.VAULT_SOL || "",
    eth: process.env.VAULT_ETH || "",
    discordId: process.env.VAULT_DISCORD_ID || ""
  });
}
