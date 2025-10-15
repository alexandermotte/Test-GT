import * as z from "zod";

export const setPasswordFormSchema = (t: Translation) => {
  return z
    .object({
      email: z.string().email(t("validation.email")),
      newPassword: z
        .string()
        .regex(
          /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{6,}$/,
          t("validation.password"),
        ),
      confirmPassword: z
        .string()
        .regex(
          /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{6,}$/,
          t("validation.password"),
        ),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
      message: t("validation.password-match"),
      path: ["confirmPassword"],
    });
};

export const paymentFormSchema = (t: Translation) => {
  return z.object({
    firstName: z.string().min(2, t("validation.first-name")),
    lastName: z.string().min(2, t("validation.last-name")),
    email: z.string().email(t("validation.email")),
  });
};
