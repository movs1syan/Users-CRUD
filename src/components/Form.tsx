import React, { useState } from "react";

type FieldType = { required: boolean, message: string } | { max: number, message: string } | { type: string, message: string };

type InitialValuesType = {
  name: string, email: string, phone: string
};

type RulesType = Record<string, FieldType[]>;

type UserProps = {
  id: number,
  name: string;
  email: string;
  phone: string;
};

interface FormProps {
  mode: "add" | "edit";
  currentUser?: UserProps | null;
  initialValues?: InitialValuesType;
  rules?: RulesType;
  onFinish?: (values: InitialValuesType) => void;
  onFinishFailed?: (errors: Record<string, string>) => void;
  users: UserProps[];
  setUsers: React.Dispatch<React.SetStateAction<UserProps[]>>;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  delay: (timeout: number) => Promise<void>;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  children: (props: {
    values: InitialValuesType;
    errors: Record<string, string>;
    handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  }) => React.ReactNode;
}

const Form: React.FC<FormProps> = ({ mode, currentUser, initialValues = { name: "", email: "", phone: "" }, rules = {}, onFinish, onFinishFailed, users, setUsers, setOpen, delay, setIsLoading, children }) => {
  const [values, setValues] = useState<InitialValuesType>(initialValues);
  const [errors, setErrors] = useState({});

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
  };

  // Validation function
  const validate = () => {
    const newErrors: Record<string, string> = {};

    for (const field in rules) {
      const fieldRules = rules[field];
      const value = (values as any)[field];
      for (const rule of fieldRules) {
        // Required validation
        if ("required" in rule && !value) {
          newErrors[field] = rule.message;
          break;
        }

        // Maximum name length validation
        if ("max" in rule && value.length > 30) {
          newErrors[field] = rule.message;
          break;
        }

        // Email type validation
        if ("type" in rule && rule.type === "email" && value) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value)) {
            newErrors[field] = rule.message;
            break;
          }
        }

        // Phone pattern validation
        if ("type" in rule && rule.type === "phone" && value) {
          const phoneRegex = /^\+\d+$/;
          if (!phoneRegex.test(value.trim())) {
            newErrors[field] = rule.message;
            break;
          }
        }
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit handler
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (users.some(user => user.email === values.email && user.email !== currentUser?.email)) {
      setErrors(prev => ({ ...prev, email: "User with this email already exists" }));
      return;
    }

    if (validate()) {
      onFinish?.(values);
      setOpen(false);

      if (mode === "add") {
        const nextId = users.length > 0 ? Math.max(...users.map((user) => user.id)) + 1 : 1;
        const updatedUsers = [...users, { id: nextId, ...values }];

        setIsLoading(true);
        await delay(500);

        setUsers(updatedUsers);
        localStorage.setItem("users", JSON.stringify(updatedUsers));
      }

      if (mode === "edit" && currentUser) {
        const updatedUsers = users.map((user) => user.id === currentUser.id ? {...user, ...values} : user);

        setIsLoading(true);
        await delay(500);

        setUsers(updatedUsers);
        localStorage.setItem("users", JSON.stringify(updatedUsers));
      }

      setIsLoading(false);
      setValues(initialValues);
    } else {
      onFinishFailed?.(errors);
    }
  };

  return children({ values, errors, handleChange, handleSubmit });
};

export default Form;
