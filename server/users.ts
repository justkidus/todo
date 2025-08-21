"use server";
import { db } from "../db/drizzle";
import {users,User} from "../db/schema";
import { eq } from "drizzle-orm"; 
export async function getUsers(){
    try{

    const rawResult = await db.select().from(users);

    // check what you got
    console.log(rawResult);

    // Make plain JSON
    const allUsers = rawResult.rows ?? rawResult; // use rows if rawResult has it


return allUsers.map(user=>({
    ...user,
    createdAt: user.createdAt? new Date(user.createdAt).toISOString():null,
    updatedAt: user.updatedAt ? new Date(user.updatedAt).toISOString() : null,
}))
}catch(error){
    console.error(error);
    throw error;
}
}

export async function createUser(user: Omit<User,"id" | "createdAt"|"updatedAt">){
    try{
const newUser=await db.insert(users).values(user);
return newUser;
}catch(error){
    console.error(error);
    return {error:"failed to create user"};
}
}

export async function updateUser(id:string,user: Omit<User,"id" | "createdAt"|"updatedAt">){
    try{
    const updatedUser=await db.update(users).set(user).where(eq(users.id,id));
    // return updatedUser;
    }catch(error){
console.error(error);
return {error:"failed to update user"};
    }
}

export async function deleteUser(id:string){
    try{
    const deletedUser=await db.delete(users).where(eq(users.id, id));
    // return deletedUser;
    }catch(error){
        console.error(error);
        return {
            error:"failed to delete user"
        }
    }
}

