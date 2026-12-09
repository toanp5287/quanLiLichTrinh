import { useTranslation } from "react-i18next";
import ListCategory from "../component/ListCategory";
import NewCategory from "../component/NewCategory";

function Categorie() {
  const { t } = useTranslation();

  return (
    <div className="page-view page-categories">
      <header className="topbar">
        <div className="page-title">
          <h1>{t("categories.title")}</h1>
          <p>{t("categories.subtitle")}</p>
        </div>
      </header>

      <div className="workspace-grid">
        <ListCategory />
        <NewCategory />
      </div>
    </div>
  );
}

export default Categorie;
