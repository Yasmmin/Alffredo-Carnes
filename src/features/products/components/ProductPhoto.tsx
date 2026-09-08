import { Product } from "../types/product";

interface ProductPhotoProps {
  product: Product;
  large?: boolean;
}

export function ProductPhoto({ product, large = false }: ProductPhotoProps) {
  return (
    <div className={`product-photo ${large ? "product-photo--large" : ""}`}>
      <img
        src={product.image ?? "/images/cortes-alffredo.png"}
        alt={`Apresentação do produto ${product.name}`}
        style={{ objectPosition: product.imagePosition }}
        loading={large ? "eager" : "lazy"}
        width={large ? 760 : 420}
        height={large ? 620 : 300}
      />
      {product.badge && <span className="product-badge">{product.badge}</span>}
    </div>
  );
}

