import fs from "fs/promises";
import path from "path";

export interface Device {
  modelName: string;
  modelNumber: number;
  lastSeen: string; // ISO date string
  status: string;
}

const HOURS_24 = 24 * 60 * 60 * 1000;

export async function processDevices(filePath: string): Promise<Device[]> {
  try {
    const absolutePath = path.resolve(filePath);
    const fileContent = await fs.readFile(absolutePath, "utf-8");

    const lines = fileContent.split("\n").filter(Boolean);

    return lines.flatMap((line) => {
      const [modelName, modelNumber, lastSeen, status] = line.split(",");

      if (!modelName || !modelNumber || !lastSeen || !status) {
        return [];
      }

      return [
        {
          modelName: modelName.trim(),
          modelNumber: Number(modelNumber),
          lastSeen: lastSeen.trim(),
          status: status.trim(),
        },
      ];
    });
  } catch (error) {
    console.error("Error processing devices:", error);
    throw error;
  }
}

export async function getOnlineDevicesLast24h(
  filePath: string,
): Promise<Pick<Device, "modelName" | "modelNumber">[]> {
  const devices = await processDevices(filePath);
  const now = Date.now();

  return devices
    .filter((device) => {
      const lastSeenTime = new Date(device.lastSeen).getTime();
      return (
        device.status.toLowerCase() === "online" &&
        now - lastSeenTime <= HOURS_24
      );
    })
    .map(({ modelName, modelNumber }) => ({
      modelName,
      modelNumber,
    }));
}

export async function getOfflineDevices(filePath: string): Promise<Device[]> {
  const devices = await processDevices(filePath);

  return devices.filter((device) => device.status.toLowerCase() === "offline");
}
