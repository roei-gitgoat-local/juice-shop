import express from "express";
import { exec } from "child_process";

export const lookRoot = express();

lookRoot.get("/lookroot", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

lookRoot.get("/lookroot/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
