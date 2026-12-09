import { logIn } from "@/services/log-in/login.services";
import { createHmac } from "crypto";                                                  // 🆕

import { NextAuthOptions } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google";                              // 🆕
import FacebookProvider from "next-auth/providers/facebook";
import { registerData } from "@/services/sign-up/sendRegisterData.services";


// 🆕 بيولّد باسورد ثابت لكل إيميل، والسيرفر بس هو اللي يقدر يحسبه
function passwordForSocialUser(email: string) {
    const hash = createHmac("sha256", process.env.AUTH_SECRET!)
        .update(email.toLowerCase())
        .digest("hex")
        .slice(0, 12);
    return `Fc@1${hash}`;
}


export const authOptionsForLogin : NextAuthOptions ={
    providers:[
        Credentials({
            name:"Credentials",
            credentials:{
                email:{label:"email",type:"email"},
                password:{label:"password",type:"password"},
            },
            authorize: async (credentials)=>{
                if(!credentials?.email || !credentials.password){
                    return null;
                }
                const response = await logIn({
                    email:credentials.email,
                    password:credentials.password,
                })
                if(response.message === "success"){
                    return response;
                }else{
                    throw new Error(response.message || "Invalid Credentials")
                }
                return null;
            }
        }),

// 🆕
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
        // 🆕
        FacebookProvider({
            clientId: process.env.FACEBOOK_CLIENT_ID!,
            clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
        }),
    ],
    pages:{
        signIn:"/login",
        // 
        error:"/login",  
    },
    callbacks:{

         // 🆕 الـ bridge بين Google/Facebook و Route API
        async signIn({ user, account }){
            // الـ credentials شغالة لوحدها، مش محتاجة حاجة هنا
            if (account?.provider === "credentials") return true;

            const loginUrl = `${process.env.NEXTAUTH_URL}/login`;

            // Facebook ممكن يرجع من غير email
            if (!user.email) return `${loginUrl}?error=NoEmail`;

            const email = user.email;
            const password = passwordForSocialUser(email);

            // 1) جرّب signin عند Route (اليوزر داخل قبل كده)
            let routeResponse = await logIn({ email, password });

            // 2) لو فشل، يبقى أول مرة، فاعمله register
            if (routeResponse.message !== "success") {
                routeResponse = await registerData({
                    name: user.name || email.split("@")[0],
                    email,
                    password,
                    rePassword: password,
                    phone: "01000000000",
                    terms: true,
                });
            }

            // 3) لو الاتنين فشلوا، ارجع للوجين وابعت السبب
            if (routeResponse.message !== "success") {
                return `${loginUrl}?error=${encodeURIComponent(routeResponse.message || "SocialLoginFailed")}`;
            }

            // 4) نجح: نحط بيانات Route جوه الـ user، بنفس الشكل اللي الـ credentials بترجعه
            user.user = routeResponse.user;
            user.token = routeResponse.token;
            return true;
        },


        jwt({token , user}){
            if(user){
                token.user=user.user;
                token.token=user.token;
            }
            return token;
        },
        session({session,token}){
            if(token){
                session.user=token.user;
            }
            return session;
        }
    }
}