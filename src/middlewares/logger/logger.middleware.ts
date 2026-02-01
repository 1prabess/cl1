import { NextFunction, Request } from 'express';

export const loggerMiddleware = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const { ip, method, path } = req;
  const now = new Date().toISOString();

  console.log(`[Middleware] ${now} ${method} ${path} - from ${ip}`);

  next();
};
