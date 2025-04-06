"use server";

import { cookies } from "next/headers";
import { auth, db } from "../../../firebase/admin";

const ONE_WEEK = 60 * 60 * 24 * 7 * 1000;

export async function signUp(params: SignupParams) {
  const { uid, name, email } = params;
  try {
    const userRecord = await db.collection("users").doc(uid).get();

    if (userRecord.exists) {
      return {
        success: false,
        message: "User already exists",
      };
    }

    const newUser = await db.collection("users").doc(uid).set({
      name,
      email,
    });
    return {
      success: true,
      message: `Account created succesfully. Please sign in.`,
    };
  } catch (error: any) {
    console.error("Error in user registeration", error);

    //check firebase specific error
    if (error.code === "auth/email-already-exists") {
      return {
        success: false,
        message: "The email is already in use",
      };
    }

    return {
      success: false,
      message: "Failed to register user ",
    };
  }
}

export async function setSessionCookie(idToken: string) {
  const cookieStore = await cookies();

  const sessionCookie = await auth.createSessionCookie(idToken, {
    expiresIn: ONE_WEEK,
  });

  cookieStore.set("session", sessionCookie, {
    maxAge: ONE_WEEK,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    sameSite: "lax",
  });
}

export async function signIn(params: SigninParams) {
  const { email, idToken } = params;

  try {
    const userRecord = await auth.getUserByEmail(email);
    if (!userRecord) {
      return {
        success: false,
        message: "User doesnot exists",
      };
    }
    //generate session if user exists
    await setSessionCookie(idToken);
  } catch (error) {
    console.log("Error during user signin", error);

    return {
      success: false,
      message: "Failed to login at the moment",
    };
  }
}

export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();

  const sessionCookie = cookieStore.get("session")?.value;

  if (!sessionCookie) return null;

  try {
    const decodedClaims = await auth.verifySessionCookie(sessionCookie, true); // second to check if we have revoked

    const userRecord = await db
      .collection("users")
      .doc(decodedClaims.uid)
      .get();

    if (!userRecord.exists) return null;

    return {
      ...userRecord.data(),
      id: userRecord.id,
    } as User;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function isAuthenticated() {
  const user = await getCurrentUser();

  return !!user;
}

// Sign out user by clearing the session cookie
export async function signOut() {
  const cookieStore = await cookies();

  cookieStore.delete("session");
}