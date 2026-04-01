/**
 * schema.ts — GraphQL Type Definitions
 *
 * Defines the entire GraphQL schema for the car service using SDL (Schema Definition
 * Language) via the `gql` template tag.
 *
 * This file only describes *what* the API looks like — the actual logic lives in
 * resolvers.ts.
 */
import { gql } from 'graphql-tag';

const schema = gql`


  type Car {
    id: ID!
    make: String!
    model: String!
    year: Int!
    }

    type Query {
    getCars: [Car!]!
    car(id: ID!): Car
   }


  type Mutation {
    addCar(make: String!, model: String!, year: Int!): Car!
    deleteCar(id: ID!): Boolean!
    updateCar(id: ID!, make: String, model: String, year: Int): Car
  }

`;

export default schema;  









