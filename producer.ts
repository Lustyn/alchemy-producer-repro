import type { producer } from "./alchemy.run.js";

export default {
    async fetch(_: Request, env: typeof producer.Env) {
        console.log(env);
        await env.QUEUE.send("hello world");

        return new Response("ok");
    }
}