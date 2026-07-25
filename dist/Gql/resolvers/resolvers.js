import { db } from "../../db.js";
export const resolvers = {
    Query: {
        products: () => db.products,
        product: (parent, args, context) => {
            return db.products.find((pd) => pd.id === args.productID);
        },
        categories: () => db.categories,
        category: (parent, args, context) => {
            return db.categories.find((cat) => cat.id === args.categoryID);
        },
    },
    Product: {
        category: (parent, args, context) => {
            return db.categories.find((cat) => cat.id === parent.categoryId);
        },
        reviews: (parent, args, context) => {
            return db.reviews.filter((rev) => rev.productId === parent.id);
        }
    },
    Category: {
        products: (parent, args, context) => {
            return db.products.filter((pd) => pd.categoryId === parent.id);
        }
    }
};
