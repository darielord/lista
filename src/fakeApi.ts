import { type ApiError } from "./types";

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) =>
    setTimeout(() => {
      resolve();
    }, ms),
  );
}

export function maybeFail(): ApiError | null {
  if (Math.random() < 0.3) {
    if (Math.random() < 0.5) {
      return { kind: "network" };
    } else {
      return { kind: "server", status: 500 };
    }
  }
  return null;
}
