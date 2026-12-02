import * as zod from "zod"
export const myRegisterSchema = zod
  .object({
    name: zod
      .string("Name must be text")
      .nonempty("Name is required")
      .min(3, "Name must be larger than 3 characters")
      .max(10, "Name must be less than 10 characters"),
    email: zod.email("Invalid Email").nonempty("Email is required"),
    phone: zod
      .string()
      .nonempty("Phone is required")
      .regex(/^01[0125][0-9]{8}$/, "Invalid Phone Number"),
    password: zod
      .string()
      .nonempty("Password is required")
      .regex(
        /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
        `password must contain 1 number (0-9) password must contain 1 uppercase letters password must contain 1 lowercase letters password must contain 1 non-alpha numeric number password is 8-16 characters with no space`,
      ),
    rePassword: zod.string().nonempty("Password is required"),
  })
  .refine(
    (object) => {
      return object.password === object.rePassword;
    },
    {
      error: " password & rePassword not match ",
      path: ["rePassword"],
    },
  );


export type RegisterSchemaType = zod.infer<typeof myRegisterSchema>


export const myLoginSchema = zod
  .object({

    email: zod.email("Invalid Email").nonempty("Email is required"),
    password: zod
      .string()
      .nonempty("Password is required")
      .regex(
        /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
        `password must contain 1 number (0-9) password must contain 1 uppercase letters password must contain 1 lowercase letters password must contain 1 non-alpha numeric number password is 8-16 characters with no space`,
      )
  })


export type LoginSchemaType = zod.infer<typeof myLoginSchema>