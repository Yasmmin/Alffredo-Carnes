import { Beef, ChevronRight } from "lucide-react";
import { Link } from "@/app/routes/Link";
import { homeCategories } from "../data/categories";

export function CategoryRail() {
  return (
    <div className="category-rail">
      {homeCategories.map(([slug, label, note], index) => (
        <Link
          href={slug === "ofertas" ? "/ofertas" : `/categoria/${slug}`}
          className="category-card"
          key={slug}
        >
          <span>{String(index + 1).padStart(2, "0")}</span>
          <Beef aria-hidden="true" />
          <h3>{label}</h3>
          <p>{note}</p>
          <ChevronRight aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}

