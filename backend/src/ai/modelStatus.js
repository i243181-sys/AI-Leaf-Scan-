import { env } from "../config/env.js";

export function getModelStatus() {
  if (env.ROBOFLOW_API_KEY) {
    return {
      trained: true,
      status: "configured",
      provider: "roboflow",
      modelId: env.ROBOFLOW_MODEL_ID,
      message: `Roboflow model ${env.ROBOFLOW_MODEL_ID} is configured for inference.`,
    };
  }

  return {
    trained: false,
    status: "not_trained",
    provider: "local",
    modelId: null,
    message: "Model training will be implemented in the next phase, or configure ROBOFLOW_API_KEY to use hosted inference.",
  };
}
