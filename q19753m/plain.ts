import express from "express";
import { exec } from "child_process";

export const plainPage = express();

plainPage.get("/plain", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

plainPage.get("/plain/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
