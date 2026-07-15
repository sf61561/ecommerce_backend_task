import { createBrowserRouter } from "react-router-dom";
import { Login } from "../pages/Login";
import AuthLayout from "../layouts/AuthLayout";
import Register from "../pages/Register";
import UserDashboard from "../pages/UserDashboard";
import ProtectedRoute from "./ProtectedRoute";
import AdminDashboard from "../pages/AdminDashboard";
import { Redirect } from "./Redirect";
import { NotFound } from "../pages/NotFound";
import AdminLayout from "../layouts/AdminLayout";
import AdminProducts from "../pages/AdminProducts";
import AdminProfile from "../pages/AdminProfile";
import AdminUsers from "../pages/AdminUsers";
import AdminCreateProduct from "../pages/AdminCreateProduct";
import AdminEditProduct from "../pages/AdminEditProduct";
import AdminCategory from "../pages/AdminCategory";
import AdminCreateCategory from "../pages/AdminCreateCategory";
import UsersLayout from "../layouts/UsersLayout";
import UserProduct from "../pages/UserProduct";
import UserCart from "../pages/UserCart";
import UserPayment from "../pages/UserPayment";



const router = createBrowserRouter([
  {
    path: "/",
    element: <Redirect />
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
        {
            path: "login",
            element: <Login />
        },
        {
            path: "register",
            element: <Register />
        }
    ]
  },
  {
    path: "/user",
    element: <ProtectedRoute role="user" />,
    children: [
      {
        path: "",
        element: <UsersLayout />,
        children: [
          {
            path: "dashboard",
            element: <UserDashboard />
          },
          {
            path: "products",
            element: <UserProduct />
          },
          {
            path: "cart",
            element: <UserCart />
          },
          {
            path: "payment/:id",
            element: <UserPayment />
          }
        ]
      }
    ]
  },
  {
    path: "/admin",
    element: <ProtectedRoute role="admin" />,
    children: [
      {
        path: "",
        element: <AdminLayout />,
        children: [
          {
            path: "dashboard",
            element: <AdminDashboard />
          },
          {
            path: "products",
            element: <AdminProducts />
          },
          {
            path: "products/create",
            element: <AdminCreateProduct />
          },
          {
            path: "products/edit/:id",
            element: <AdminEditProduct />
          },
          {
            path: "categories",
            element: <AdminCategory />
          },
          {
            path: "categories/create",
            element: <AdminCreateCategory />
          },
          {
            path: "profile",
            element: <AdminProfile />
          },
          {
            path: "users",
            element: <AdminUsers />
          }
        ]
      }
    ]
  },
  {
    path : "*",
    element : <NotFound />
  }
])

export default router;