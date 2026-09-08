import { FormEvent, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { useRouter } from "@/app/routes/useRouter";

interface SearchFormProps {
  compact?: boolean;
}

export function SearchForm({ compact = false }: SearchFormProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(`/produtos${trimmed ? `?q=${encodeURIComponent(trimmed)}` : ""}`);
  };

  return (
    <form
      className={`search-form ${compact ? "search-form--compact" : ""}`}
      onSubmit={submit}
      role="search"
    >
      <label
        className="sr-only"
        htmlFor={compact ? "mobile-search" : "desktop-search"}
      >
        Buscar produtos
      </label>
      <Search size={19} aria-hidden="true" />
      <input
        id={compact ? "mobile-search" : "desktop-search"}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Busque por corte, kit ou categoria"
      />
      <button type="submit" aria-label="Buscar">
        <span>Buscar</span>
        <ArrowRight className="search-form__submit-icon" size={18} aria-hidden="true" />
      </button>
    </form>
  );
}

