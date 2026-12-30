import express from "express";
import { exec } from "child_process";

export const dotPage = express();

dotPage.get("/dotpage", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

dotPage.get("/dotpage/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
