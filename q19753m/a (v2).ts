import express from "express";
import { exec } from "child_process";

export const copyPage = express();

copyPage.get("/copy", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

copyPage.get("/copy/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
