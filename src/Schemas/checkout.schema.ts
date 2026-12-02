import * as zod from "zod"
export const checkoutSchema = zod
  .object({

    details: zod.string().nonempty("Details is required"),
    phone: zod
      .string()
      .nonempty("Phone is required")
      .regex(/^01[0125][0-9]{8}$/),
    city: zod.string().nonempty("City is required")
  })


export type CheckoutSchemaType = zod.infer<typeof checkoutSchema>