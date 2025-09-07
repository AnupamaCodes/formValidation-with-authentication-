import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/mongodb";
import User from "@/app/models/user";
import chalk from "chalk";

// 🎨 Custom log styles
const success = (msg: string) => console.log(chalk.bgGreen.black(" SUCCESS "), chalk.green(msg));
const errorLog = (msg: string) => console.error(chalk.bgRed.white(" ERROR "), chalk.red(msg));
const info = (msg: string) => console.log(chalk.bgBlue.white(" INFO "), chalk.blue(msg));

// ✅ GET single user
export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    info(`Fetching user with ID: ${params.id}`);
    const user = await User.findById(params.id);

    if (!user) {
      errorLog("User not found");
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    success("User fetched successfully");
    return NextResponse.json(user);
  } catch (error) {
    errorLog("Failed to fetch user");
    return NextResponse.json({ error: "Failed to fetch user" }, { status: 500 });
  }
}

// ✏️ PUT update user
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const body = await req.json();
    info(`Updating user with ID: ${params.id}`);

    const updatedUser = await User.findByIdAndUpdate(params.id, body, { new: true });

    if (!updatedUser) {
      errorLog("User not found for update");
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    success("User updated successfully");
    return NextResponse.json(updatedUser);
  } catch (error) {
    errorLog("Failed to update user");
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
  }
}

// ❌ DELETE user
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    info(`Deleting user with ID: ${params.id}`);

    const deletedUser = await User.findByIdAndDelete(params.id);

    if (!deletedUser) {
      errorLog("User not found for delete");
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    success("User deleted successfully");
    return NextResponse.json({ success: true });
  } catch (error) {
    errorLog("Failed to delete user");
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 });
  }
}
