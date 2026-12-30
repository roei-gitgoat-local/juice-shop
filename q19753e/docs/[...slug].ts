import express from "express";
import { exec } from "child_process";

export const slugPage = express();

slugPage.get("/slugpage", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

slugPage.get("/slugpage/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
