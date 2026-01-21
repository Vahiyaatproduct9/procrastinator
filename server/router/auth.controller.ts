import Elysia from "elysia";

export default new Elysia({ prefix: '/auth' })
  .get('/', () => "This is the Auth endpoint.")