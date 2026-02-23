import { useEffect, useState } from "react";

type Device = {
  modelName: string;
  modelNumber: number;
  lastSeen: string;
  status: string;
};

const BASE_URL = "http://localhost:7000";

const DevicesDisplay = () => {
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDevices = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/devices`);

        if (!res.ok) {
          throw new Error("Failed to fetch devices");
        }

        const data: Device[] = await res.json();
        setDevices(data);
      } catch (err) {
        setError("Error fetching devices");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDevices();
  }, []);

  if (loading) return <p>Loading devices...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Online Devices (Last 24h)</h2>
      <table>
        <tr>
          <td>Model name</td>
          <td>Model number</td>
        </tr>
          {devices.map((device, index) => (
            <tr key={index}>
              <td>{device.modelName}</td>
              <td>{device.modelNumber}</td>
            </tr>
          ))}
      </table>
    </div>
  );
};

export default DevicesDisplay;
