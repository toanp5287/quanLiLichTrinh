
import ListCategory from '../component/listCategory'
import NewCategory from '../component/newCategory'
import { useQuery } from '@tanstack/react-query';
interface UserInfo {
  id: string;
  email: string;
  fullName: string;
}
function Categorie() {
  const { data: user } = useQuery<UserInfo>({
    queryKey: ["me"],
    queryFn: async () => {
      throw new Error("Không được gọi API");
    },
    enabled: false,
  });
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
