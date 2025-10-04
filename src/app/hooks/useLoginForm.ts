import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
type FormValues = {
  email: string;
  password: string;
  rememberMe: boolean;
};
const useLoginForm = () => {
  const router = useRouter();
  const form = useForm<FormValues>({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: true,
    },
  });
  const onSubmit = (data: FormValues) => {
    console.log("Form submission : ", data);
    router.push("/employee/dashboard");
  };
  return { form, onSubmit };
};
export default useLoginForm;
