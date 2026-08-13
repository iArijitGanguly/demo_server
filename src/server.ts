import { app } from "./app.js";
import { connectToDatabase } from "./configs/db.config.js";
import { PORT } from "./configs/server.config.js";

async function startServer() {
  await connectToDatabase();

  app.listen(PORT, () => {
    console.log(`[Server]: Running on PORT ${PORT}`);
  });
}

startServer();