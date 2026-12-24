import express from "express";
import { exec } from "child_process";

export const lookDx = express();

lookDx.get("/lookdx", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

lookDx.get("/lookdx/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
