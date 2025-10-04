export interface ApplicationsSectionProps {
  onCreate: () => void;
  onViewMore: (data: ApplicationData) => void;
}

export interface ApplicationData {
  title: string;
  date: string;
  subtitle: string;
  description: string;
  status: string;
}
