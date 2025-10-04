import { useForm } from "react-hook-form";

type ApplicationFormValues = {
  name: string;
  email: string;
  applicationType: string;
  applicationSubject: string;
  date: string;
  description: string;
};
const useApplicationForm = () => {
  const form = useForm<ApplicationFormValues>({
    mode: "onTouched",
    shouldFocusError: true,
    defaultValues: {
      name: "",
      email: "",
      applicationType: "",
      applicationSubject: "",
      date: new Date().toISOString().split("T")[0],
      description: "",
    },
  });
  const onSubmit = (data: ApplicationFormValues) => {
    console.log("🚀 ~ onSubmit ~ data:", data);
  };
  return { form, onSubmit };
};
export default useApplicationForm;
