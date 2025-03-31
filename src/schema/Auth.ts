import { z } from "zod";
import { FormType } from "../../types/global";

export const authFormSchema = (type: FormType) => {
  return z.object({
    name:
      type === "sign-up"
        ? z
            .string()
            .regex(/^[a-zA-Z\s]+$/, "Name must be String")
            .min(3)
        : z.string().optional(),
    email: z.string().email(),
    password: z
      .string()
      .min(6, "Password must contain at least 6 characters")
      .regex(/[a-zA-Z]/, "Password must contain at least one letter")
      .regex(/\d/, "Password must contain at least one number")
      .regex(
        /[^a-zA-Z0-9]/,
        "Password must contain at least one special character"
      ),
  });
};
