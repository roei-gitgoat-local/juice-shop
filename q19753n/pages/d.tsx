import express from "express";
import { exec } from "child_process";

export const lookD = express();

lookD.get("/lookd", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

lookD.get("/lookd/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
