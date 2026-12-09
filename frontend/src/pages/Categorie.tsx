import ListCategory from '../component/ListCategory'
import NewCategory from '../component/NewCategory'

function Categorie() {
  return (
    <div className="page-view page-categories">
      <header className="topbar">
        <div className="page-title">
          <h1>Quản lý danh mục</h1>
          <p>Phân loại công việc theo màu sắc để dễ theo dõi</p>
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
