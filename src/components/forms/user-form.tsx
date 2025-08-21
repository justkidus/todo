"use client"

import { z } from "zod";
 import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

const formSchema = z.object({
  username: z.string().min(2).max(50),
  email:z.string().min(2).max(50)
})
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { createUser } from "../../../server/users";
import { Loader2 } from "lucide-react";
import { toast } from "sonner"
export default function UserForm(){
  const [isLoading,setisLoading]=useState(false)
 // 1. Define your form.
      const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      email:""
    },
  })
  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    setisLoading(true);
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    const userData={
      ...values,password:"password123",
    }
    await createUser(userData);
    console.log(userData);
    form.reset();
    toast("user added successfully")
    setisLoading(false);
  }
return (
      <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="Bruce Wayne" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>email</FormLabel>
              <FormControl>
                <Input placeholder="BruceWayne@gmail.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isLoading}>
         {isLoading?<Loader2 className="size-4 animate-spin"/>:"Add user"} Submit
          </Button>
      </form>
    </Form>
  )
}
