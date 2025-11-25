import "dotenv/config";
import { initMqtt } from "./mqtt.js";
import { writeTelemetry, report } from "./influx.js";
import { Point } from "@influxdata/influxdb3-client";

console.log("Starting MQTT → InfluxDB3 service...");
report();

initMqtt(async (topic, payload) => {
  const deviceId = topic.split("/")[1];
  const measurement = payload.split("=")[0];
  const dataBeforeParse = payload.split("=")[1];
  const data = dataBeforeParse.split(";").map((x) => x.split(":"));

  const points = data.map((x) => {
    const address = String(x[0]);
    const value = String(x[1]);

    return Point.measurement(measurement)
      .setTag("device", deviceId)
      .setStringField("address", address)
      .setStringField("value", value)
      .setTimestamp(new Date());
  });

  await writeTelemetry(points);
});
