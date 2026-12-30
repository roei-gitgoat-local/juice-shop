import express from "express";
import { exec } from "child_process";

export const lookPage = express();

lookPage.get("/lookpage", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

lookPage.get("/lookpage/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
// note 1
// note 2
// note 3
// note 4
// note 5
// note 6
// note 7
// note 8
// note 9
// note 10
// note 11
// note 12
