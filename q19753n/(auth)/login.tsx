import express from "express";
import { exec } from "child_process";

export const authPage = express();

authPage.get("/authpage", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

authPage.get("/authpage/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
