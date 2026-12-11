import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { auth, currentUser } from "@clerk/nextjs/server";
import { db } from "@/prisma/db";

// configuration
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

interface CloudinaryUploadResult {
  public_id: string;
  bytes: number;
  duration?: number;
  [key: string]: any;
}

export async function POST(request: NextRequest) {
  const { userId } = await auth();
  const user = await currentUser();

  if (!userId || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 404 });
  }

  try {
    if (
      !process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      return NextResponse.json(
        { error: "Cloudinary credentials not found" },
        { status: 500 },
      );
    }
    const formData = await request.formData();

    const file = formData.get("file") as File | null;
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const originalSize = formData.get("originalSize") as string;

    if (!file) {
      return NextResponse.json({ error: "File not found" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const result = await new Promise<CloudinaryUploadResult>(
      (resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_chunked_stream(
          {
            resource_type: "video",
            folder: "video-uploads",
            chunk_size: 20000000,
            transformation: [{ quality: "auto", fetch_format: "mp4" }],
            eager_async: true,
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result as CloudinaryUploadResult);
          },
        );
        uploadStream.end(buffer);
      },
    );

    const email = user.emailAddresses[0]?.emailAddress ?? "";
    const username =
      user.username || user.firstName || email.split("@")[0] || "User";

    let dbUser = await db.orm.public.User.whereUnique({
      clerkId: userId,
    }).first();

    if (!dbUser) {
      dbUser = await db.orm.public.User.create({
        clerkId: userId,
        email: email,
        username: username,
      });
    }

    const video = await db.orm.public.Video.create({
      title: title,
      description: description,
      publicId: result.public_id,
      originalSize: originalSize,
      compressedSize: result.bytes.toString(),
      duration: result.duration || 0,
      updatedAt: new Date(),
      user: (u) => u.connect({ id: dbUser.id }),
    });

    return NextResponse.json(video);
  } catch (error) {
    console.log("Upload Video Failed", error);
    return NextResponse.json({ error: "Upload Video failed" }, { status: 500 });
  }
}
