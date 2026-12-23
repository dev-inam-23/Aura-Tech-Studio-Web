import * as yup from "yup";

export const contactSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Name is required.")
    .min(3, "name must be at least 3 letters."),

  company: yup
    .string()
    .trim()
    .required("Company is required.")
    .min(3, "company must be at least 3 letters."),

  email: yup
    .string()
    .trim()
    .required("Email is required.")
    .email("email must be correct."),

  number: yup
    .string()
    .required("Number is required.")
    .matches(/^[0-9]+$/, "Only numbers are allowed.")
    .length(10, "phone number must be 10 digits."),

  message: yup
    .string()
    .trim()
    .required("Message is required.")
    .min(10, "message must be at least 10 letters."),
});