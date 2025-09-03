/// <reference types="@types/node" />

import alchemy from "alchemy";
import { Queue, ReactRouter, Worker } from "alchemy/cloudflare";

const app = await alchemy("alchemy-producer-repro-react-router");

export const queue = await Queue("queue");

export const consumer = await Worker("consumer", {
  entrypoint: "./workers/consumer.ts",
  eventSources: [queue],
});

export const website = await ReactRouter("website", {
  bindings: {
    QUEUE: queue,
  },
  eventSources: [await Queue("dummy-queue")],
});

console.log({
  url: website.url,
});

await app.finalize();
