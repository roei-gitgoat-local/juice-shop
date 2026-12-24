import express from "express";

export const userPage = express();

userPage.get("/user", (_req, res) => {
  res.send("ok");
});

userPage.get("/user/go", (req, res) => {
  res.redirect(req.query.next as string);
});
