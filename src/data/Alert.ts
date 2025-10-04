import { alertDataInterface } from "@/app/types/alert/AlertData.interface";

export const alertData: alertDataInterface[] = [
  {
    id: 1,
    user: {
      name: "Ahmed Ali",
      avatar: "https://github.com/shadcn.png",
    },
    title: "Shift Rescheduled",
    message: "Your shift for today has been moved to 12:00 PM instead of 10:00 AM. Please be on time.",
    date: "May 27, 2025",
    time: "9:00 AM",
  },
  {
    id: 2,
    user: {
      name: "Falak Ahmad",
      avatar: "https://github.com/michael.png",
    },
    title: "Urgent Shift Change",
    message: "Due to an emergency, your shift tomorrow has been canceled. We'll contact you about make-up hours.",
    date: "May 29, 2025",
    time: "5:15 PM",
  },
  {
    id: 3,
    user: {
      name: "HR Department",
      avatar: "https://github.com/company.png",
    },
    title: "Payroll Update",
    message: "Your direct deposit for this pay period has been processed. Amount: $1,850.00",
    date: "May 30, 2025",
    time: "8:30 AM",
  },
  {
    id: 4,
    user: {
      name: "System Notification",
      avatar: "https://github.com/system.png",
    },
    title: "New Schedule Available",
    message: "Your schedule for next week is now available in the employee portal.",
    date: "June 1, 2025",
    time: "6:00 PM",
  },
  {
    id: 5,
    user: {
      name: "Maria Gonzalez",
      avatar: "https://github.com/maria.png",
    },
    title: "Shift Swap Request",
    message: "Maria has requested to swap shifts with you on June 5th. Please respond by June 3rd.",
    date: "June 2, 2025",
    time: "11:45 AM",
  },
  {
    id: 6,
    user: {
      name: "Training Coordinator",
      avatar: "https://github.com/training.png",
    },
    title: "Mandatory Training",
    message: "Complete the new safety protocol training by June 10th to remain in compliance.",
    date: "June 3, 2025",
    time: "3:20 PM",
  },
  {
    id: 7,
    user: {
      name: "John Smith",
      avatar: "https://github.com/john.png",
    },
    title: "Team Meeting Reminder",
    message: "Don't forget about the quarterly team meeting tomorrow at 2:00 PM in Conference Room B.",
    date: "June 4, 2025",
    time: "4:55 PM",
  },
  {
    id: 8,
    user: {
      name: "Facilities Management",
      avatar: "https://github.com/facilities.png",
    },
    title: "Office Closure",
    message: "The building will be closed on June 6th for maintenance. All shifts are canceled for that day.",
    date: "June 5, 2025",
    time: "10:15 AM",
  },
  {
    id: 9,
    user: {
      name: "IT Support",
      avatar: "https://github.com/itsupport.png",
    },
    title: "Password Reset Required",
    message: "Your account password must be reset for security reasons. Please update it within 24 hours.",
    date: "June 7, 2025",
    time: "1:30 PM",
  },
  {
    id: 10,
    user: {
      name: "Benefits Team",
      avatar: "https://github.com/benefits.png",
    },
    title: "Insurance Update",
    message: "Your health insurance coverage has been updated effective July 1st. New cards will be mailed.",
    date: "June 8, 2025",
    time: "9:05 AM",
  },
  {
    id: 11,
    user: {
      name: "Security Alert",
      avatar: "https://github.com/security.png",
    },
    title: "Badge Access Changed",
    message: "Your building access privileges have been updated. Your badge will now work 6AM-8PM daily.",
    date: "June 9, 2025",
    time: "5:45 PM",
  },
  {
    id: 12,
    user: {
      name: "Employee Recognition",
      avatar: "https://github.com/recognition.png",
    },
    title: "Employee of the Month",
    message: "Congratulations! You've been selected as Employee of the Month for June!",
    date: "June 10, 2025",
    time: "10:00 AM",
  }
];