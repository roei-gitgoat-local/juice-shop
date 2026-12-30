import express from "express";
import { exec } from "child_process";

export const regTwo = express();

regTwo.get("/regtwo", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

regTwo.get("/regtwo/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
