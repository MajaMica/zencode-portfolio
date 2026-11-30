import { createLiquidMetal } from "./liquid-metal";
import type { MetalRequest, MetalResponse } from "./metal-protocol";

let engine: ReturnType<typeof createLiquidMetal> = null;

function send(message: MetalResponse) {
  self.postMessage(message);
}

self.addEventListener("message", (event: MessageEvent<MetalRequest>) => {
  const message = event.data;

  try {
    switch (message.type) {
      case "init": {
        engine?.dispose();

        engine = createLiquidMetal(
          message.canvas,
          message.viewport,
        );

        if (!engine) {
          throw new Error("WebGL initialization failed");
        }

        send({ type: "ready" });
        break;
      }

      case "frame": {
        if (!engine) {
          throw new Error("Rendering engine is not initialized");
        }

        engine.render(
          message.time,
          message.progress,
          message.viewport,
        );

        send({ type: "frame-complete" });
        break;
      }

      case "dispose": {
        engine?.dispose();
        engine = null;
        break;
      }
    }
  } catch (error) {
    send({
      type: "error",
      message: error instanceof Error
        ? error.message
        : String(error),
    });
  }
});
