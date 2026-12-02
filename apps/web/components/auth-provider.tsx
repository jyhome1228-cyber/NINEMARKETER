'use client';
import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {onAuthStateChanged,signOut,signInWithEmailAndPassword,createUserWithEmailAndPassword,type User} from 'firebase/auth';
import {firebaseConfigured,firebaseServices} from '../lib/firebase';
type Session={user:User|null;ready:boolean;cloud:boolean;error:string};
const Context=createContext<Session>({user:null,ready:false,cloud:firebaseConfigured,error:''});
export function useSession(){return useContext(Context);}
export function AuthProvider({children}:{children:ReactNode}){const [session,setSession]=useState<Session>({user:null,ready:!firebaseConfigured,cloud:firebaseConfigured,error:''});useEffect(()=>{if(!firebaseConfigured)return;try{return onAuthStateChanged(firebaseServices().auth,user=>setSession({user,ready:true,cloud:true,error:''}),()=>setSession({user:null,ready:true,cloud:true,error:'인증 초기화 실패'}));}catch{setSession({user:null,ready:true,cloud:true,error:'Firebase 초기화 실패'});}},[]);return <Context.Provider value={session}>{children}</Context.Provider>;}
export async function login(email:string,password:string,register:boolean){const {auth}=firebaseServices();return register?createUserWithEmailAndPassword(auth,email,password):signInWithEmailAndPassword(auth,email,password);}
export async function logout(){await signOut(firebaseServices().auth);}
