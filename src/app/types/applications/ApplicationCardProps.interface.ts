export interface ApplicationCardProps {
  title: string;
  date: string;
  subtitle: string;
  description: string;
  status: string; 
  onViewMore: (data: {
    title: string;
    date: string;
    subtitle: string;
    description: string;
    status: string;
  }) => void;
}
