import Elysia from "elysia";

export default new Elysia({ prefix: '/general' })
  .get('/', () => "This is the general Category")