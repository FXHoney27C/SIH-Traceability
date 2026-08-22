import { Router, Request, Response } from "express";
import crypto from "crypto";

const router = Router();

// SHA-256 Hash utility for Blockchain block creation
router.post("/blockchain/hash", (req: Request, res: Response) => {
  try {
    const { previousHash, timestamp, data, nonce } = req.body;
    const str = JSON.stringify({ previousHash, timestamp, data, nonce });
    const hash = crypto.createHash("sha256").update(str).digest("hex");
    res.json({ hash });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to generate hash" });
  }
});

export default router;
