import Fastify from 'fastify';
import cors from "@fastify/cors";
import autoLoad from '@fastify/autoload'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import type { TypeBoxTypeProvider } from '@fastify/type-provider-typebox'

const __filename = fileURLToPath(import.meta.url)
const __dirname = join(dirname(__filename), 'src')

const fastify = Fastify({ logger: true }).withTypeProvider<TypeBoxTypeProvider>();


await fastify.register(cors, {
  origin: "http://localhost:4000", 
  methods: ["GET", "PUT", "POST", "DELETE"]
});

await fastify.register(autoLoad, {
  dir: join(__dirname, 'plugins')
})
await fastify.register(autoLoad, {
  dir: join(__dirname, 'decorators')
})

fastify.register(autoLoad, {
  dir: join(__dirname, 'routes'),
  routeParams: true
})


const port = Number(process.env.API_PORT) || 4000;
const host = '::';

try {
    await fastify.listen({ port, host });
} catch (error) {
    fastify.log.error(error);
    process.exit(1);
}
