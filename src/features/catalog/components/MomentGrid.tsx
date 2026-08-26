import { ArrowRight } from "lucide-react";
import { Link } from "@/app/routes/Link";
import { momentCardsData } from "../data/categories";

export function MomentGrid() {
  return (
    <div className="moment-grid">
      {momentCardsData.map(([title, text, href, cls]) => (
        <Link href={href} className={`moment-card ${cls}`} key={title}>
          <div>
            <p>{text}</p>
            <h3>{title}</h3>
            <span>
              Explorar seleção <ArrowRight size={16} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

