
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Filter } from "lucide-react";
import "./ItemFilter.css";

export const ItemFilter = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const category = pathname.startsWith("/category/")
    ? pathname.split("/")[2]
    : "";

  const handleCategoryChange = (selectedCategory) => {
    if (selectedCategory === "") {
      navigate("/");
    } else {
      navigate(`/category/${selectedCategory}`);
    }

    setIsOpen(false);
  };

  return (
    <div className="item-filter">
      <button
        className="filter-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Filtrar por categoría"
        aria-expanded={isOpen}
      >
        <Filter className="filter-icon" /> 
      </button>

      {isOpen && (
        <div className="filter-dropdown">
          <button
            className={!category ? "active" : ""}
            onClick={() => handleCategoryChange("")}
          >
            Todos los productos
          </button>

          <button
            className={category === "mangas" ? "active" : ""}
            onClick={() => handleCategoryChange("mangas")}
          >
            Mangas
          </button>

          <button
            className={category === "figuras" ? "active" : ""}
            onClick={() => handleCategoryChange("figuras")}
          >
            Figuras
          </button>

          <button
            className={category === "peluches" ? "active" : ""}
            onClick={() => handleCategoryChange("peluches")}
          >
            Peluches
          </button>

          <button
            className={category === "accesorios" ? "active" : ""}
            onClick={() => handleCategoryChange("accesorios")}
          >
            Accesorios
          </button>
        </div>
      )}
    </div>
  );
};
