# GraphQL Queries

## Get All Products

```graphql
query AllProducts {
  products {
    id
    name
    image
    price
    __typename
  }
}
```

---

## Get Single Product

```graphql
query SingleProduct($productId: ID!) {
  product(productID: $productId) {
    name
    image
    onStock
    price
  }
}
```
