/**
 * server.ts — Entry Point
 *
 * Bootstraps the Apollo GraphQL server using the standalone adapter (no Express needed).
 * Wires together the GraphQL schema (type definitions) and resolvers, then starts
 * listening on port 4000. The GraphQL playground / endpoint is available at
 * http://localhost:4000/graphql once the server is running.
 *
 */
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import Resolvers from "./resolvers";
import Schema from "./schema";

async function startServer() {
    const server = new ApolloServer({
        typeDefs: Schema,
        resolvers: Resolvers,
    });

    const { url } = await startStandaloneServer(server, {
        listen: { port: 4000 },
    });

    console.log(`Server is running at ${url}graphql`);
}

startServer().catch((error) => {
    console.error("Error starting the server:", error);
}); 