import { ApplicationsInterface } from "@/app/types/applications/Applications.interface";

export const applications:ApplicationsInterface[]= [
  {
    id: 1,
    title: "Leave Application",
    date: "2025-06-01",
    subtitle: "Sick Leave",
    description:
      "I am not feeling well and will be taking a sick day. I will keep you updated.",
    status: "Approved",
  },
  {
    id: 2,
    title: "Work From Home",
    date: "2025-06-05",
    subtitle: "WFH for 2 Days",
    description:
      "Requested WFH due to personal reasons. Ensuring availability during working hours.",
    status: "Reviewed",
  },
  {
    id: 3,
    title: "Vacation Leave",
    date: "2025-06-10",
    subtitle: "Vacation for 1 Week",
    description:
      "Planning a vacation trip with family, will complete pending work beforehand.",
    status: "Submitted",
  },
  {
    id: 4,
    title: "Medical Leave",
    date: "2025-06-12",
    subtitle: "Hospital Appointment",
    description:
      "Medical checkup scheduled, requesting 1-day leave for appointment and rest.",
    status: "Declined",
  },
  {
    id: 5,
    title: "Maternity Leave",
    date: "2025-06-20",
    subtitle: "Maternity Leave Application",
    description:
      "Maternity leave request as per company policy. Expected duration: 3 months.",
    status: "Canceled",
  },
];
