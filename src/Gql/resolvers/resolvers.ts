import { db } from "../../db.js";

export const resolvers = {
  Query: {
    products: () => db.products,

    product: (
      parent: any, args: { productID: string }, context: any) => {
      return db.products.find((pd) => pd.id === args.productID);
    },

    categories: () => db.categories,

    category: (parent: any, args: {categoryID: string}, context: any) => {
        return db.categories.find((cat) => cat.id === args.categoryID);
    },
  },
  Product: {
    category: (parent: any, args: any, context: any) => {
        return db.categories.find((cat) => cat.id === parent.categoryId);
    },
    reviews: (parent: any, args: any, context: any) => {
        return db.reviews.filter((rev) => rev.productId === parent.id);
    }
  },
  Category: {
    products: (parent: any, args: any, context: any) => {
        return db.products.filter((pd) => pd.categoryId === parent.id);
    }
  }
}