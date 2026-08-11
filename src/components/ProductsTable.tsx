import { products } from "../data/mock";
import type { Product } from "../data/mock";
import { useNavigate, useParams } from "react-router";
import "./ProductsTable.css";

export function ProductsTable() {
  const { productId } = useParams();
  const navigate = useNavigate();

  return (
    <section className="products-table-container">
      <table data-testid="products-table">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Category</th>
            <th scope="col">Price</th>
            <th scope="col">Stock</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product: Product) => (
            <tr
              key={product.id}
              data-testid={`product-row-${product.id}`}
              className={
                product.id === productId ? "product-row--active" : undefined
              }
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <td className="entity-name">{product.name}</td>
              <td>{product.category}</td>
              <td>${product.price.toFixed(2)}</td>
              <td>{product.inStock ? "In Stock" : "Out of Stock"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
