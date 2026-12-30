import express from "express";
import { exec } from "child_process";

export const plusPage = express();

plusPage.get("/pluspage", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

plusPage.get("/pluspage/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
