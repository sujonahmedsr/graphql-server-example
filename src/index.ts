import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { db } from "./db.js";

const typeDefs = `#graphql
  type Product {
    id: ID!
    name: String
    image: String
    description: String
    price: Float
    quantity: Int
    onStock: Boolean
  }

  type Query {
    products: [Product]
    product(productID: ID!): Product
  }
`;

const resolvers = {
  Query: {
    products: () => db.products,

    product: (
      parent: any,
      args: { productID: string },
      context: any
    ) => {
      return db.products.find((pd) => pd.id === args.productID);
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`🚀  Server ready at: ${url}`);