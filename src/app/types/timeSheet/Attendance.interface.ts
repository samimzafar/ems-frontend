import { JSX } from "react";


export interface AttendanceHeaderInterface {
  activePercentage: number;
  fullWorkDays: number;
}

export interface AttendanceStatInterface {
  label: string;
  value: number;
  color: string;
  width: string;
}

export interface SummaryCardInterface {
  label: string;
  value: number;
  icon: JSX.Element;
  bg: string;
}
