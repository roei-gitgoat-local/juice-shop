import express from "express";
import { exec } from "child_process";

export const teamPage = express();

teamPage.get("/team", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

teamPage.get("/team/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
