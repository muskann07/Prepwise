import { signOut } from "@/lib/actions/auth.action";

export async function GET() {
  try {
    await signOut();
    return Response.json(
      { success: true, message: "Logged Out successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.log("Eror in signout", error);
    return Response.json(
      { success: false, message: "Failed to signout" },
      { status: 500 }
    );
  }
}
