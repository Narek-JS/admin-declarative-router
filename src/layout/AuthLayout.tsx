import { selectUser, selectUserIsAuthenticated } from "store/auth/selectors";
import { AuthLanguageSwitcher } from "components/LanguageSwitcher";
import { Outlet, useNavigate } from "react-router-dom";
import { useAppSelector } from "store/hooks";
import { Suspense, useEffect } from "react";
import { ROUTES } from "constants/routes";
import { Spinner } from "components/UI";

const AuthLayout: React.FC = () => {
  const isAuthenticated = useAppSelector(selectUserIsAuthenticated);
  const user = useAppSelector(selectUser);

  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated && user) {
      navigate(ROUTES.DASHBOARD);
    }
  }, [isAuthenticated, navigate, user]);

  return (
    <main className="p-4 flex-1 overflow-auto h-screen">
      <div className="absolute top-4 right-4 z-10">
        <AuthLanguageSwitcher />
      </div>

      <Suspense fallback={<Spinner />}>
        <Outlet />
      </Suspense>
    </main>
  );
};

export { AuthLayout };
