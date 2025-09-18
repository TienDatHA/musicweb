import { RouterName } from "./router-name";

export const enum NavName {
  Home = "Trang chủ",
  SongSheet = "Danh sách phát",
  Singer = "Ca sĩ",
  Personal = "Trang cá nhân",
  Setting = "Cài đặt",
  SignIn = "Đăng nhập",
  SignUp = "Đăng ký",
  SignOut = "Đăng xuất",
}

// Thanh điều hướng bên trái
export const HEADERNAVLIST = [
  {
    name: NavName.Home,
    path: RouterName.Home,
  },
  {
    name: NavName.SongSheet,
    path: RouterName.SongSheet,
  },
  {
    name: NavName.Singer,
    path: RouterName.Singer,
  },
];

// Thanh điều hướng bên phải
export const SIGNLIST = [
  {
    name: NavName.SignIn,
    path: RouterName.SignIn,
  },
  {
    name: NavName.SignUp,
    path: RouterName.SignUp,
  },
];

// Menu thả xuống người dùng
export const MENULIST = [
  {
    name: NavName.Personal,
    path: RouterName.Personal,
  },
  {
    name: NavName.Setting,
    path: RouterName.Setting,
  },
  {
    name: NavName.SignOut,
    path: RouterName.SignOut,
  },
];
