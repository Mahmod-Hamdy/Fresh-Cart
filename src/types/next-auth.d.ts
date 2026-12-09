import NextAuth from "next-auth"
import {JWT} from "next-auth/jwt"
declare module "next-auth" {
    interface User{
        user:UserOfDataInLogIn;
        token:string;
    }
}
interface UserOfDataInLogIn{
    name:string;
    email:string;
    role:string;
}
declare module "next-auth/jwt"{
    interface JWT{
        user:UserOfDataInLogIn
        token:string          // 🆕
    }
}