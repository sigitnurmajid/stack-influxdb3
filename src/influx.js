import { InfluxDBClient } from "@influxdata/influxdb3-client";

export const influx = new InfluxDBClient({
  host: process.env.INFLUX_URL,
  token: process.env.INFLUX_TOKEN,
  database: process.env.INFLUX_DATABASE,
});

export async function writeTelemetry(points) {
  try {
    await influx.write(points);
  } catch (err) {
    console.error("[InfluxDB] Error writing:", err);
  }
}

export async function report() {
  const response = await influx.getServerVersion();
  console.log(response);
}
