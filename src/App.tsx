import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Layout from "./components/Layout";
import Learn from "./features/Learn/LearnPage";
import LessonPage from "./features/Lesson/LessonPage";
import { AvatarPage, Courses, Leaderboard, Profile, Quests } from "./features/Social/SocialPages";

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { if (pathname !== "/") scrollTo(0, 0); }, [pathname]);
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Learn />} />
        <Route path="leaderboard" element={<Leaderboard />} />
        <Route path="quests" element={<Quests />} />
        <Route path="profile" element={<Profile />} />
        <Route path="avatar" element={<AvatarPage />} />
        <Route path="courses" element={<Courses />} />
      </Route>
      <Route path="lesson/:id" element={<LessonPage />} />
    </Routes>
  );
}
