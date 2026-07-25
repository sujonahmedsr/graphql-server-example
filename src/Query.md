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

## Get All Categories

```graphql
query allCategory {
  categories {
    id
    name
  }
}
```

---

## Get Single Category

```graphql
query singleCateogy($categoryId: ID!) {
  category(categoryID: $categoryId) {
    id
    name
    __typename
  }
}
```

## One to One relationship all proudcts and single products

```graphql
query allProducts {
  products {
    name
    description
    image
    price
    onStock
    quantity
    category {
      name
    }
  }
}
```

```graphql
query singleProduct($productId: ID!) {
  product(productID: $productId) {
    name
    description
    image
    price
    category {
      name
    }
  }
}
```

```graphql
query allCategory {
  categories {
    name
    products {
      name
      description
      image
      price
      onStock
    }
  }
}
```

```graphql
query singleCategory($categoryId: ID!) {
  category(categoryID: $categoryId) {
    name
    products {
      name
      description
      image
      price
    }
  }
}
```
