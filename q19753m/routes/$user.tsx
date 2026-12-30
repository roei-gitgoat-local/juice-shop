import express from "express";
import { exec } from "child_process";

export const dollarPage = express();

dollarPage.get("/dollarpage", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

dollarPage.get("/dollarpage/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
