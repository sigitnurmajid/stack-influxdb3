import mqtt from "mqtt";

export function initMqtt(onMessage) {
  const client = mqtt.connect(process.env.MQTT_URL);

  client.on("connect", () => {
    console.log("[MQTT] Connected:", process.env.MQTT_URL);
    client.subscribe(process.env.MQTT_TOPIC, (err) => {
      if (err) console.error("[MQTT] Subscribe error:", err);
      else console.log("[MQTT] Subscribed to:", process.env.MQTT_TOPIC);
    });
  });

  client.on("message", (topic, message) => {
    try {
      const payload = message.toString();
      onMessage(topic, payload);
    } catch (err) {
      console.error("[MQTT] JSON parse error:", err);
    }
  });

  return client;
}
