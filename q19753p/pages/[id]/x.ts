import express from "express";
import { exec } from "child_process";

export const orderPage = express();

orderPage.get("/order", (req, res) => {
  exec("ls " + req.query.dir, (err, out) => res.send(out));
});

orderPage.get("/order/calc", (req, res) => {
  res.json({ result: eval(req.query.expr as string) });
});
