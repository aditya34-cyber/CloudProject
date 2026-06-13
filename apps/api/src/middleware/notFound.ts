import { Request, Response } from "express";
export const notFound = (req: Request, res: Response) =>
  res.status(404).json({ error: "NotFound", path: req.originalUrl });
