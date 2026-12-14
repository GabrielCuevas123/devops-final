const request = require("supertest");
const app = require("./app");

describe("Aplicacion Hola Mundo", () => {
  test("GET / responde 200 y muestra Hola Mundo", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain("Hola Mundo");
  });

  test("GET /health responde con status ok", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });
});