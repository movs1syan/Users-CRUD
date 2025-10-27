import React from "react";

type InitialValuesType = {
  name: string, email: string, phone: string
};

interface FormChildrenProps {
  values: InitialValuesType;
  errors: Record<string, string>;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const FormChildren: React.FC<FormChildrenProps> = ({values, errors, handleChange}) => {
  return (
      <>
      {/* Name */}
      <label className="flex flex-col gap-2">
        <span><span className="text-red-600 mr-2">*</span>Name</span>
        <input
          name="name"
          value={values.name}
          onChange={handleChange}
          className="rounded-md border border-gray-300 hover:border-blue-500 focus:outline-none
                    focus:border-blue-700 transition-colors duration-300 py-1 px-3"
          required
        />
        {errors.name && (
          <p className="text-red-600 text-sm">{errors.name}</p>
        )}
      </label>

      {/* Email */}
      <label className="flex flex-col gap-2">
        <span><span className="text-red-600 mr-2">*</span>Email</span>
        <input
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          className="rounded-md border border-gray-300 hover:border-blue-500 focus:outline-none
                    focus:border-blue-700 transition-colors duration-300 py-1 px-3"
          required
        />
        {errors.email && (
          <p className="text-red-600 text-sm">{errors.email}</p>
        )}
      </label>

      {/* Phone */}
      <label className="flex flex-col gap-2">
        <span><span className="text-red-600 mr-2">*</span>Phone</span>
        <input
          name="phone"
          type="tel"
          value={values.phone}
          onChange={handleChange}
          className="rounded-md border border-gray-300 hover:border-blue-500 focus:outline-none
                    focus:border-blue-700 transition-colors duration-300 py-1 px-3"
          required
        />
        {errors.phone && (
          <p className="text-red-600 text-sm">{errors.phone}</p>
        )}
      </label>
      </>
  );
};

export default FormChildren;