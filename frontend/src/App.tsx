import { Routes, Route } from "react-router-dom";

import LayoutToday from "./layouts/LayoutToday";

import Today from "./pages/Today";
import Week from "./pages/Week";
import Categorie from "./pages/Categorie";
import Stats from "./pages/Stats";
import Setting from "./pages/Settings";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient();
function App() {

  return (
    <QueryClientProvider client={queryClient}> <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<LayoutToday />}>
        <Route index element={<Today />} />
        <Route path="week" element={<Week />} />
        <Route path="categories" element={<Categorie />} />
        <Route path="stats" element={<Stats />} />
        <Route path="settings" element={<Setting />} />
      </Route>
    </Routes ></QueryClientProvider>

  );
}

export default App;
