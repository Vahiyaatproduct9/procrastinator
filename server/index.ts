import type { BunRequest } from "bun";
import Elysia from "elysia";
import authController from "./router/auth.controller";
import generalController from "./router/general.controller";
import { errorToResponse } from "elysia/adapter/bun/handler";
const server = new Elysia();
const PORT = process.env.PORT || 3000;
server.use(authController)
  .use(generalController)
  .listen(PORT, () => console.log("Server running on port:" + PORT));
errorToResponse(new Error("LOL"), { status: 500, headers: { 'content-type': 'plain/text' } })