export interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  dept: string;
  photo: string;
  bio: string;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  grade: string;
  room: string;
}

export interface Student {
  id: string;
  rollNo: string;
  name: string;
  attendance: 'present' | 'absent' | 'late' | null;
}

export interface Exam {
  id: string;
  subject: string;
  date: string;
  type: string;
  status: 'upcoming' | 'completed';
}

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  submissions: number;
  totalStudents: number;
}

export interface Message {
  id: string;
  sender: string;
  role: 'parent' | 'admin' | 'student';
  content: string;
  timestamp: string;
  unread: boolean;
}

export interface TimetableSlot {
  day: string;
  time: string;
  subject: string;
  grade: string;
}

export interface LeaveRequest {
  id: string;
  type: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface Resource {
  id: string;
  title: string;
  type: 'book' | 'content' | 'project';
  category: string;
  description: string;
}
