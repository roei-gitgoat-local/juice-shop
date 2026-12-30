import express from "express";
import { exec } from "child_process";

export const rootPage = express();

rootPage.get("/root", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

rootPage.get("/root/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
