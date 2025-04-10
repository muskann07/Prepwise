"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import FormField from "./FormField";
import { authFormSchema } from "@/schema/Auth";
import { useRouter } from "next/navigation";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../../firebase/client";
import { signIn, signUp } from "@/lib/actions/auth.action";

export default function AuthForm({ type }: { type: FormType }) {
  const formSchema = authFormSchema(type);
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  // console.log("The form created with use form", form);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      if (type === "sign-up") {
        const { name, email, password } = values;

        //only concerned with authentication
        const userCredentials = await createUserWithEmailAndPassword(
          auth,
          email,
          password as string
        );

        const result = await signUp({
          uid: userCredentials.user.uid,
          name: name!,
          email
        });

        if (!result?.success) {
          toast.error(result?.message);
          return;
        }

        toast.success("Account created successfully. Please sign in.");
        // console.log("Sign Up", values);
        router.push("/sign-in");
      }

      if (type === "sign-in") {
        const { email, password } = values;
        const userCredentials = await signInWithEmailAndPassword(
          auth,
          email,
          password as string
        );

        const idToken = await userCredentials.user.getIdToken();

        if (!idToken) {
          toast.error("Signin failed");
          return;
        }

        await signIn({ email, idToken });
        toast.success(`Welcome back user`);
        // console.log("Sign Up", values);
        router.push("/");
      }
    } catch (error) {
      console.log(error);
      toast.error(isSignIn ? "Error during signin" : "Error during signup");
    }
  }

  const isSignIn = type === "sign-in";

  return (
    <div className="card-border lg:min-w-[566px] text-white">
      <div className="flex flex-col gap-6 card py-14 px-10">
        {/* image and logo */}
        <div className="flex flex-row gap-2 justify-center">
          <Image src="/logo.svg" alt="logo" height={32} width={38} />
          <h2 className="text-primary-100">PrepWise</h2>
        </div>

        <h3>Prepare Your Interview with AI</h3>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="w-full space-y-6 mt-4 form"
          >
            {!isSignIn && (
              // Render name field
              <>
                <FormField
                  control={form.control}
                  type="text"
                  label="Name"
                  name="name"
                  placeholder="Enter your name "
                />
                <div className="error-msg">
                  {form.formState.errors?.name?.message}
                </div>
              </>
            )}

            {/* Render Email Field */}
            <>
              <FormField
                control={form.control}
                type="email"
                label="Email"
                name="email"
                placeholder="Enter your email "
              />
              <div className="error-msg">
                {form.formState.errors.email?.message}
              </div>
            </>

            {/* Render Password Field */}
            <>
              <FormField
                control={form.control}
                type="password"
                label="Password"
                name="password"
                placeholder="******* "
              />
              <div className="error-msg">
                {form.formState.errors.password?.message}
              </div>
            </>

            <Button type="submit" className="hover:cursor-pointer">
              {isSignIn ? "Sign In" : "Create an account"}
            </Button>
          </form>
        </Form>

        {/* Link to switch auth pages */}

        {
          <p>
            {isSignIn
              ? "Don't have an account ? "
              : "Already have an account ? "}
            <Link
              href={isSignIn ? "/sign-up" : "/sign-in"}
              className="font-semibold text-blue-500 underline ml-1"
            >
              {isSignIn ? "Create new account" : "Continue login"}
            </Link>
          </p>
        }
      </div>
    </div>
  );
}