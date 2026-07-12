import app from "./app.js";
import { connectDB, disconnectDB } from "./config/db.js";
import { startScheduledJobs } from "./jobs/scheduler.js";

const PORT = parseInt(process.env.PORT ?? "5000", 10);
const HOST = process.env.HOST ?? "0.0.0.0";

const startServer = async () => {
  try {
    // Connect to database
    await connectDB();
    // server side
    const server = app.listen(PORT, HOST, () => {
      console.log(` AssetFlow server running on http://${HOST}:${PORT}`);
      console.log(` Environment: ${process.env.NODE_ENV ?? "development"}`);
    });

    startScheduledJobs();

    const shutdown = async (signal) => {
      console.log(`\n ${signal} received. Shutting down gracefully...`);

      server.close(async () => {
        console.log(" HTTP server closed");
        await disconnectDB();
        console.log(" Shutdown complete");
        process.exit(0);
      });

      setTimeout(() => {
        console.error(" Forced shutdown after timeout");
        process.exit(1);
      }, 10_000);
    };

    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGINT", () => shutdown("SIGINT"));

    process.on("uncaughtException", (error) => {
      console.error("Uncaught Exception:", error);
      shutdown("uncaughtException");
    });

    process.on("unhandledRejection", (reason) => {
      console.error(" Unhandled Promise Rejection:", reason);
      shutdown("unhandledRejection");
    });
  } catch (error) {
    console.error(" Server startup failed:", error);
    process.exit(1);
  }
};

startServer();