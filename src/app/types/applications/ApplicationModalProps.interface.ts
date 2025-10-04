export interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  date: string;
  subtitle: string;
  description: string;
  status?: string; 
  
}
