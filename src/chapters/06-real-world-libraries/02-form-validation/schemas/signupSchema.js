import { toTypedSchema } from "@vee-validate/zod";
import * as z from "zod";

export const signupSchema = toTypedSchema(
  z
    .object({
      email: z.string().email("올바른 이메일 형식이 아니다."),
      password: z.string().min(8, "비밀번호는 8자 이상이어야 한다."),
      confirmPassword: z.string(),
      nickname: z.string().min(2, "닉네임은 2자 이상이어야 한다."),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "비밀번호가 일치하지 않는다.",
      path: ["confirmPassword"],
    }),
);
