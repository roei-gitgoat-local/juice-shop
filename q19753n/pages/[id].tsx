import express from "express";
import { exec } from "child_process";

export const userPage = express();

userPage.get("/user", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

userPage.get("/user/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
