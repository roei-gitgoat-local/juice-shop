import express from "express";

export const userPage = express();

userPage.get("/user", (_req, res) => {
  res.send("ok");
});
