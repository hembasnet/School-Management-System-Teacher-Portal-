import { Teacher, Subject, Exam, Assignment, Message, TimetableSlot, LeaveRequest, Resource, Student } from './types';

export const mockTeacher: Teacher = {
  id: 'T101',
  name: 'Dr. Sarah Wilson',
  email: 's.wilson@eduportal.com',
  phone: '+1 (555) 0123',
  dept: 'Mathematics & Sciences',
  photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
  bio: 'Dedicated educator with 12 years of experience in higher secondary mathematics. Passionate about making complex concepts accessible through interactive teaching methods.',
};

export const mockSubjects: Subject[] = [
  { id: '1', code: 'MATH101', name: 'Advanced Calculus', grade: 'Grade 11-A', room: 'B-302' },
  { id: '2', code: 'PHYS201', name: 'Quantum Physics', grade: 'Grade 12-C', room: 'S-104' },
  { id: '3', code: 'STAT105', name: 'Statistics & Probability', grade: 'Grade 10-B', room: 'B-201' },
];

export const mockStudents: Student[] = [
  { id: 'S1', rollNo: '101', name: 'James Carter', attendance: null },
  { id: 'S2', rollNo: '102', name: 'Emma Watson', attendance: null },
  { id: 'S3', rollNo: '103', name: 'Liam Neeson', attendance: null },
  { id: 'S4', rollNo: '104', name: 'Olivia Rodrigo', attendance: null },
  { id: 'S5', rollNo: '105', name: 'Noah Centineo', attendance: null },
];

export const mockExams: Exam[] = [
  { id: 'E1', subject: 'Advanced Calculus', date: '2024-05-20', type: 'Mid-term', status: 'upcoming' },
  { id: 'E2', subject: 'Quantum Physics', date: '2024-05-15', type: 'Final', status: 'upcoming' },
  { id: 'E3', subject: 'Statistics', date: '2024-04-10', type: 'Unit Test', status: 'completed' },
];

export const mockAssignments: Assignment[] = [
  { id: 'A1', title: 'Derivatives Worksheet', subject: 'MATH101', dueDate: '2024-05-14', submissions: 24, totalStudents: 30 },
  { id: 'A2', title: 'Schrödinger\'s Equation Report', subject: 'PHYS201', dueDate: '2024-05-18', submissions: 12, totalStudents: 28 },
];

export const mockMessages: Message[] = [
  { id: 'M1', sender: 'Mrs. Gable (Parent)', role: 'parent', content: 'Hello Dr. Wilson, I would like to discuss James\'s recent quiz performance.', timestamp: '10:30 AM', unread: true },
  { id: 'M2', sender: 'Principal Office', role: 'admin', content: 'Meeting rescheduled for tomorrow at 3 PM in the conference hall.', timestamp: 'Yesterday', unread: false },
];

export const mockTimetable: TimetableSlot[] = [
  { day: 'Monday', time: '09:00 - 10:00', subject: 'Calculus', grade: '11-A' },
  { day: 'Monday', time: '11:00 - 12:00', subject: 'Physics', grade: '12-C' },
  { day: 'Tuesday', time: '10:00 - 11:00', subject: 'Statistics', grade: '10-B' },
  { day: 'Wednesday', time: '09:00 - 10:00', subject: 'Calculus', grade: '11-A' },
];

export const mockLeaves: LeaveRequest[] = [
  { id: 'L1', type: 'Sick Leave', startDate: '2024-06-01', endDate: '2024-06-02', reason: 'Fever and cold', status: 'approved' },
  { id: 'L2', type: 'Personal Leave', startDate: '2024-06-15', endDate: '2024-06-15', reason: 'Family event', status: 'pending' },
];

export const mockResources: Resource[] = [
  { id: 'R1', title: 'Thomas\' Calculus (14th Edition)', type: 'book', category: 'Mathematics', description: 'Core textbook for advanced calculus students.' },
  { id: 'R2', title: 'Quantum Mechanics for Beginners', type: 'content', category: 'Physics', description: 'Interactive video series and lecture notes.' },
  { id: 'R3', title: 'Solar System Prototype', type: 'project', category: 'Integrated Science', description: 'Collaborative project between physics and geography classes.' },
];

export const mockHolidays = [
  { name: 'Memorial Day', date: '2024-05-27' },
  { name: 'Summer Break starts', date: '2024-06-20' },
  { name: 'Independence Day', date: '2024-07-04' },
];

export const mockAnnouncements = [
  { title: 'Annual Science Fair 2024', date: 'Posted 2 days ago', priority: 'high' },
  { title: 'Updated Safety Protocols', date: 'Posted 1 week ago', priority: 'medium' },
  { title: 'Parent-Teacher Meeting next Friday', date: 'Posted yesterday', priority: 'high' },
];
