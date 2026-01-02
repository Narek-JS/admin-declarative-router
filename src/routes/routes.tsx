import { Routes, Route } from "react-router-dom";
import { MainLayout } from "layout/MainLayout";
import { AuthLayout } from "layout/AuthLayout";
import { ROUTES } from "constants/routes";
import { lazy } from "react";

// Main Layout Pages
const RolesDetails = lazy(() => import("pages/UsersAccess/Roles/RolesDetails"));
const Roles = lazy(() => import("pages/UsersAccess/Roles/Roles"));
const Users = lazy(() => import("pages/UsersAccess/Users"));
const Admin = lazy(() => import("pages/UsersAccess/Admin"));

const Events = lazy(() => import("pages/Events/Events"));
const EventsDetails = lazy(() => import("pages/Events/EventsDetails"));

const Commission = lazy(() => import("pages/Commission"));

const Providers = lazy(() => import("pages/Providers/Providers"));
const ProvidersDetails = lazy(() => import("pages/Providers/ProvidersDetails"));

const Products = lazy(() => import("pages/Products/Products"));
const ProductsDetails = lazy(() => import("pages/Products/ProductsDetails"));

const Categories = lazy(() => import("pages/Category/Categories"));
const CategoryDetails = lazy(() => import("pages/Category/CategoryDetails"));

const Agents = lazy(() => import("pages/Agents/Agents"));
const AgentDetails = lazy(() => import("pages/Agents/AgentDetails"));

const Dashboard = lazy(() => import("pages/Dashboard"));

const Lessons = lazy(() => import("pages/Lessons/Lessons"));
const LessonsDetails = lazy(() => import("pages/Lessons/LessonsDetails"));

// Auth Layout Pages
const SignUp = lazy(() => import("pages/auth/SignUp"));
const SignIn = lazy(() => import("pages/auth/SignIn"));

const AppRoutes = () => (
  <Routes>
    <Route element={<MainLayout />}>
      {/* Main Routes */}
      <Route index element={<Dashboard />} />

      <Route path={ROUTES.LESSONS} element={<Lessons />} />
      <Route
        path={ROUTES.LESSONS_DETAILS + "/:id?"}
        element={<LessonsDetails />}
      />

      <Route path={ROUTES.EVENTS} element={<Events />} />
      <Route
        path={ROUTES.EVENTS_DETAILS + "/:id?"}
        element={<EventsDetails />}
      />

      <Route path={ROUTES.COMMISSION} element={<Commission />} />

      <Route path={ROUTES.PROVIDERS} element={<Providers />} />
      <Route
        path={ROUTES.PROVIDERS_DETAILS + "/:id?"}
        element={<ProvidersDetails />}
      />

      <Route path={ROUTES.PRODUCTS} element={<Products />} />
      <Route
        path={ROUTES.PRODUCTS_DETAILS + "/:id?"}
        element={<ProductsDetails />}
      />

      <Route path={ROUTES.CATEGORIES} element={<Categories />} />
      <Route
        path={ROUTES.CATEGORY_DETAILS + "/:id?"}
        element={<CategoryDetails />}
      />

      <Route path={ROUTES.AGENTS} element={<Agents />} />
      <Route path={ROUTES.AGENT_DETAILS + "/:id?"} element={<AgentDetails />} />

      {/* User Access Routes */}
      <Route path={ROUTES.ROLE_DETAILS + "/:id?"} element={<RolesDetails />} />
      <Route path={ROUTES.ROLES} element={<Roles />} />
      <Route path={ROUTES.USERS} element={<Users />} />
      <Route path={ROUTES.ADMIN} element={<Admin />} />
    </Route>

    {/* Auth Routes */}
    <Route element={<AuthLayout />}>
      <Route path={ROUTES.SIGN_UP} element={<SignUp />} />
      <Route path={ROUTES.SIGN_IN} element={<SignIn />} />
    </Route>
  </Routes>
);

export { AppRoutes as Routes };
