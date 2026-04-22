import { create } from "zustand";


interface User {
    id:string,
    name:string,
    email:string,
    role: "USER" | "SUPER_ADMIN" | "STATION_ADMIN"
}

interface AuthState {
    user: User | null,
    token:string | null,
    isAuthenticated:boolean,

    setAuth:(data:{user:User,token:string} ) => void,
    logout:() => void;
}

export const useAuthStore = create<AuthState>((set)=>({
    user:null,
    token:null,
    isAuthenticated:false,

    setAuth:({user,token}) => {
        localStorage.setItem("token",token)

        set({user,token,isAuthenticated:true})
    },

    logout:() => {
        localStorage.removeItem("token")

        set({user:null,token:null,isAuthenticated:false})
    }

}))