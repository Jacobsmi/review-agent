import fastify from "fastify";

const app = fastify();

app.get("/health", (req, res) => {
  res.send({ status: "ok" });
});

app.post("/webhooks", (req, res) => {
  const body = req.body;
  console.log(body);
  res.send({ status: "ok" });
});

app.listen({ port: 3000 }, () => {
  console.log("Server is running on port 3000");
});
