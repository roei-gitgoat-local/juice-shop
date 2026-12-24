import express from "express";
import { exec } from "child_process";

export const regOne = express();

regOne.get("/regone", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

regOne.get("/regone/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
