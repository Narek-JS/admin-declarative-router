import { selectUserIsAuthenticated } from "store/auth/selectors";
import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Header, Sidebar } from "./components";
import { useAppSelector } from "store/hooks";
import { Suspense } from "react";
import { useEffect } from "react";
import { ROUTES } from "constants/routes";
import { Spinner } from "components/UI";

const MainLayout: React.FC = () => {
  const isAuthenticated = useAppSelector(selectUserIsAuthenticated);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate(ROUTES.SIGN_IN);
    }
  }, [navigate, isAuthenticated]);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <div className="flex flex-col gap-4 flex-1 py-6 px-10">
        <Header />
        <main className="scroll-hidden flex-1 overflow-y-auto overflow-x-hidden">
          <Suspense fallback={<Spinner />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
};

export { MainLayout };
