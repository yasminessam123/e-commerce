"use server"
import { LoginSchemaType, RegisterSchemaType } from "@/Schemas/auth.schema";


export async function userRegister(data : RegisterSchemaType){
      try{
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signup` , {
      method : "POST",
      body : JSON.stringify(data),
      headers : {"content-type" : "application/json"}
    });
    return res.ok ;
    
  }
  catch(err){
  return err;
  }
}
export async function userLogin(data : LoginSchemaType){
  //     try{
  //   const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin` , {
  //     method : "POST",
  //     body : JSON.stringify(data),
  //     headers : {"content-type" : "application/json"}
  //   });

  //   const result = await res.json();
  //   console.log("result" , result);
  //   if(res.ok){
  //         const cookie = await cookies()
  //         cookie.set("userToken", result.token , {
  //           httpOnly : true
  //         })
  //   }

  //   return res.ok ;
    
  // }
  // catch{

  // }
}

export async function forgotPassword(email: string) {
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email }),
    }
  );
  const data = await res.json()
  return data ;
}

export async function verifyResetCode(resetCode: string) {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resetCode }),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    return null;
  }
}
export async function resetPassword(email: string, newPassword: string) {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/resetPassword`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, newPassword }),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    return null;
  }
}