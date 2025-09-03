import type { consumer, queue } from "../alchemy.run.js";

export default {
    async queue(batch: typeof queue.Batch, env: typeof consumer.Env) {
        console.log("batch", batch)
        batch.ackAll();
    }
} satisfies ExportedHandler<typeof consumer.Env>;