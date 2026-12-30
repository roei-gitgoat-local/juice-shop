import express from "express";
import { exec } from "child_process";

export const cafePage = express();

cafePage.get("/cafepage", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

cafePage.get("/cafepage/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
