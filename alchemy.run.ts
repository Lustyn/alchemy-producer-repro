import alchemy from "alchemy";
import { Worker, Queue } from "alchemy/cloudflare";

const app = await alchemy("alchemy-producer-repro");

const remote = true;

export const queue = await Queue("my-queue", {
    dev: {
        remote,
    }
});

export const producer = await Worker("producer", {
    entrypoint: "./producer.ts",
    bindings: {
        QUEUE: queue,
    },
});

export const consumer = await Worker("consumer", {
    entrypoint: "./consumer.ts",
    eventSources: [queue],
    dev: {
        remote,
    }
});

console.log(`Producer deployed at: ${producer.url}`);
console.log(`Consumer deployed at: ${consumer.url}`);
await app.finalize();