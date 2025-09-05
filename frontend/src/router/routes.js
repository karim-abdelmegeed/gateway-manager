import DashboardLayout from "@/layout/dashboard/DashboardLayout.vue";
// GeneralViews
import NotFound from "@/pages/NotFoundPage.vue";
import Gitways from "../pages/Gateways/Gateways.vue";
import Gateways from "../pages/Gateways/Gateways.vue";
import AddGateway from "../pages/Gateways/AddGateway.vue";
import EditGateways from "../pages/Gateways/EditGateways.vue";

// Admin pages
const Dashboard = () =>
  import(/* webpackChunkName: "dashboard" */ "@/pages/Dashboard.vue");
const Profile = () =>
  import(/* webpackChunkName: "common" */ "@/pages/Profile.vue");
const Notifications = () =>
  import(/* webpackChunkName: "common" */ "@/pages/Notifications.vue");
const Icons = () =>
  import(/* webpackChunkName: "common" */ "@/pages/Icons.vue");
const Maps = () => import(/* webpackChunkName: "common" */ "@/pages/Maps.vue");
const Typography = () =>
  import(/* webpackChunkName: "common" */ "@/pages/Typography.vue");
const routes = [
  {
    path: "/",
    component: DashboardLayout,
    redirect: "/gateways",
    children: [
      {
        path: "gateways",
        name: "gateways",
        component: Gateways,
      },
      {
        path: "add-gateway",
        name: "add-gateway",
        component: AddGateway,
      },
      {
        path: "edit-gateway/:id",
        name: "edit-gateway",
        component: EditGateways,
      },
      {
        path: "dashboard",
        name: "dashboard",
        component: Dashboard,
      },
      {
        path: "profile",
        name: "profile",
        component: Profile,
      },
    ],
  },
  { path: "*", component: NotFound },
];

/**
 * Asynchronously load view (Webpack Lazy loading compatible)
 * The specified component must be inside the Views folder
 * @param  {string} name  the filename (basename) of the view to load.
function view(name) {
   var res= require('../components/Dashboard/Views/' + name + '.vue');
   return res;
};**/

export default routes;
