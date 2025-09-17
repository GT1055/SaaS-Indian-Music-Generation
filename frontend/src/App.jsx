import { Route, Routes } from "react-router-dom";

import NotFound from "./page/notFound";
import SignUp from "./page/account/SignUp";
import SignIn from "./page/account/SignIn";
import Layout from "./page/layout/Layout";
import ForgetPassword from "./page/account/ForgetPassword";
import VerifyCode from "./page/account/VerifyCode";
import SetPassword from "./page/account/SetPassword";
import Home from "./page/home";
import Create from "./page/create";
import Library from "./page/library";
import CreatePlayListPage from "./components/library/createPlayListPage";
import Explore from "./page/explore";
import About from "./page/about";
import BlogDetailPage from "./components/about/blogDetailPage";
import SubScription from "./page/subScription";
import Profile from "./page/profile";
import Playlist from "./page/playlist";
import AdminLayout from "./Admindashboard/AdminLayout";
import Dashboard from "./Admindashboard/pages/dashboard";
import User from "./Admindashboard/pages/user";
import Songs from "./Admindashboard/pages/songs";
import PlayLists from "./Admindashboard/pages/playLists";
import Royalty from "./Admindashboard/pages/royalty";
import UserProfile from "./Admindashboard/pages/UserProfile";

function App() {
  return (
    <>
      <Routes>
        {/* user account  */}
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="/verify-code" element={<VerifyCode />} />
        <Route path="/set-password" element={<SetPassword />} />
        {/* layout for the pages  */}
        <Route path="*" element={<NotFound />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="create" element={<Create />} />
          <Route path="library" element={<Library />} />
          <Route
            path="library/create-playlist"
            element={<CreatePlayListPage />}
          />
          <Route path="explore" element={<Explore />} />
          <Route path="about" element={<About />} />
          <Route path="about/:id" element={<BlogDetailPage />} />
          <Route path="subscription" element={<SubScription />} />
          <Route path="profile" element={<Profile />} />
          <Route path="playlist" element={<Playlist />} />
        </Route>

        {/* admin dasboad layout  */}

        <Route element={<AdminLayout />}>
          <Route path="/admin/overview" element={<Dashboard />} />
          <Route path="/admin/user" element={<User />} />
          <Route path="/admin/songs" element={<Songs />} />
          <Route path="/admin/playlists" element={<PlayLists />} />
          <Route path="/admin/royalties" element={<Royalty />} />
          <Route path="/admin/user/profile" element={<UserProfile />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
