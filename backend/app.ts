import express, { Request, Response } from "express";
import cors from "cors";
import path from "path";
import {
  getOnlineDevicesLast24h,
  getOfflineDevices,
  getDevices,
} from "./services/processDevices";

const app = express();
console.log("Start .");

app.use(cors());
app.use(express.static("public"));

const PORT = process.env.PORT || 7000;

const CSV_PATH = path.join(__dirname, "data/devices.csv");

app.listen(PORT, () => {
  setTimeout(() => console.log(`we are on port ${PORT}`), 1000);
});

app.get("/people", (_req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, "public", "people.html"));
});

// ))
app.get("/friday", (_req: Request, res: Response) => {
  res.send(`
  <main style="padding: 190px">
      <pre>
      week.get("/friday", (request, response) => {
       response.send(\`&lt;<img style="display: inline-block;" width="30" height="30" src="/beer1.png" />/&gt;\`);
       });
       </pre>
       </main>
       `);
});

// All devices
app.get("/api/devices", async (_req: Request, res: Response) => {
  try {
    const onlineDevices = await getDevices(CSV_PATH);
    const data = res.json(onlineDevices);
    console.log("Device data:: ", data);
  } catch (error) {
    console.error("Error fetching online devices:", error);
    res.status(500).json({
      message: "Failed to fetch online devices",
    });
  }
});

// Show last seen in last 24 hours
app.get(
  "/api/online-devices-last-day",
  async (_req: Request, res: Response) => {
    try {
      const onlineDevices = await getOnlineDevicesLast24h(CSV_PATH);
      const data = res.json(onlineDevices);
      console.log("Device data:: ", data);
    } catch (error) {
      console.error("Error fetching online devices:", error);
      res.status(500).json({
        message: "Failed to fetch online devices",
      });
    }
  },
);

app.get("/api/offline-devices", async (_req: Request, res: Response) => {
  try {
    const offlineDevices = await getOfflineDevices(CSV_PATH);
    res.json(offlineDevices);
  } catch (error) {
    console.error("Error fetching offline devices:", error);
    res.status(500).json({
      message: "Failed to fetch offline devices",
    });
  }
});
