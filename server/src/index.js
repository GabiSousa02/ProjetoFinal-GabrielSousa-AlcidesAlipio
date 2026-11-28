import app from "./server.js";

app.listen(3000, "0.0.0.0", () => {
    console.log(`Servidor iniciado em http://localhost:3000`);
});
