import express from "express";
import { exec } from "child_process";

export const deepPage = express();

deepPage.get("/deeppage", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

deepPage.get("/deeppage/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
