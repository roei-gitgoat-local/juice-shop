import express from "express";
import { exec } from "child_process";

export const lookI = express();

lookI.get("/looki", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

lookI.get("/looki/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
