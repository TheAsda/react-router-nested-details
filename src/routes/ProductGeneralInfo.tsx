import { useParams } from "react-router"
import { getProduct } from "../data/mock"
import "./ProductGeneralInfo.css"

export function ProductGeneralInfo() {
  const { productId } = useParams()
  const product = productId ? getProduct(productId) : undefined

  if (!product) {
    return <p data-testid="product-general-info">Loading...</p>
  }

  return (
    <div data-testid="product-general-info" className="product-info">
      <dl className="info-list">
        <div className="info-row">
          <dt>Category</dt>
          <dd>{product.category}</dd>
        </div>
        <div className="info-row">
          <dt>Price</dt>
          <dd>${product.price.toFixed(2)}</dd>
        </div>
        <div className="info-row">
          <dt>In Stock</dt>
          <dd>{product.inStock ? "✓ Yes" : "✗ No"}</dd>
        </div>
        <div className="info-row">
          <dt>Description</dt>
          <dd>{product.description}</dd>
        </div>
      </dl>
    </div>
  )
}
