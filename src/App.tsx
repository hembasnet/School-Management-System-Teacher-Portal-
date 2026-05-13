/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Subjects from './pages/Subjects';
import Attendance from './pages/Attendance';
import Exams from './pages/Exams';
import Assignments from './pages/Assignments';
import Messages from './pages/Messages';
import Timetable from './pages/Timetable';
import Holidays from './pages/Holidays';
import Leaves from './pages/Leaves';
import Announcements from './pages/Announcements';
import Resources from './pages/Resources';
import Books from './pages/Books';
import Projects from './pages/Projects';
import Feedback from './pages/Feedback';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="subjects" element={<Subjects />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="exams" element={<Exams />} />
          <Route path="assignments" element={<Assignments />} />
          <Route path="messages" element={<Messages />} />
          <Route path="timetable" element={<Timetable />} />
          <Route path="holidays" element={<Holidays />} />
          <Route path="leaves" element={<Leaves />} />
          <Route path="announcements" element={<Announcements />} />
          <Route path="resources" element={<Resources />} />
          <Route path="books" element={<Books />} />
          <Route path="projects" element={<Projects />} />
          <Route path="feedback" element={<Feedback />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
