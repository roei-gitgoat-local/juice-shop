import express from "express";
import { exec } from "child_process";

export const scopePage = express();

scopePage.get("/scopepage", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

scopePage.get("/scopepage/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
