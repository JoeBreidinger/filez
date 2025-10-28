import express from "express";
const router = express.Router();
export default router;

import { getFilesIncludingFolder } from "#db/queries/files";

router.get("/", async (req, res) => {
  const files = await getFilesIncludingFolder();
  res.send(files);
});
