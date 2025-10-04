
import { PersonalInfoProfileInterface } from "@/app/types/profile/ProfileInfo.interface";
import {
  Cake,
  Briefcase,
  Calendar,
  UserCheck,
  Users,
  Phone,
  Mail,
  MapPin,
  User
} from "lucide-react";

export const PersonalProfileDetails: PersonalInfoProfileInterface[] = [
   {
    label: "Name",
    value: "Hasnain Ahmed",
    icon: User
  },
  {
    label: "Gender",
    value: "Male",
    icon: Users
  },
  {
    label: "Date of Birth",
    value: "15 August 1995",
    icon: Cake
  },
]
export const EmploymentProfileDetails: PersonalInfoProfileInterface[] = [
    {
    label: "Employment Type",
    value: "Fixed",
    icon: UserCheck
  },
  {
    label: "Joining Date",
    value: "March 1, 2023",
    icon: Calendar
  },
  {
    label: "Designation",
    value: "Customer Service Representative",
    icon: Briefcase
  },
  {
    label: "Department",
    value: "Customer Service",
    icon: Users
  },

]

export const ContactInfoData: PersonalInfoProfileInterface[] = [
  {
    label: "Contact No",
    value: "+92 300 1234567",
    icon: Phone
  },
  {
    label: "E-Mail",
    value: "Hasnain.doe@company.com",
    icon: Mail
  },
  {
    label: "Address",
    value: "123 Main Street, New York, NY 10001",
    icon: MapPin
  }
];
