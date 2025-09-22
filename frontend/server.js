import Fastify from 'fastify';
import fastifyStatic from '@fastify/static';
import { dirname, join } from 'path'

const fastify = Fastify({ logger: true });
const rutaPublic = join(dirname(process.argv[1]), "public")
await fastify.register(fastifyStatic, {
    root: rutaPublic,
    prefix: '/'

})

const port = process.env.FRONT_PORT || 3000;
const host = '::';
try {
    await fastify.listen({ port, host });
} catch (error) {
    fastify.log.error(error);
    process.exit(1);
}