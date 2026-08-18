import { NextResponse } from "next/server";

import { connectToDatabase } from "@/lib/mongodb";
import Contact from "@/lib/models/Contact";
import { contactSchema } from "@/lib/validations/contact";
import {
  sendAdminNotification,
  sendClientConfirmation,
} from "@/lib/mailer";

export async function POST(request: Request) {
  try {
    // ----------------------------------------
    // 1. Read request body
    // ----------------------------------------

    const body = await request.json();

    // ----------------------------------------
    // 2. Validate request using Zod
    // ----------------------------------------

    const validationResult = contactSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check the form fields.",
          errors: validationResult.error.flatten().fieldErrors,
        },
        {
          status: 400,
        }
      );
    }

    const data = validationResult.data;

    // ----------------------------------------
    // 3. Connect to MongoDB
    // ----------------------------------------

    await connectToDatabase();

    // ----------------------------------------
    // 4. Save contact inquiry
    // ----------------------------------------

    const contact = await Contact.create({
      name: data.name,
      email: data.email,
      businessType: data.businessType,
      message: data.message,
      status: "new",
    });

    // ----------------------------------------
    // 5. Send emails
    // ----------------------------------------

    const emailResults = await Promise.allSettled([
      sendClientConfirmation(data),
      sendAdminNotification(data),
    ]);

    const clientEmailResult = emailResults[0];
    const adminEmailResult = emailResults[1];

    // ----------------------------------------
    // 6. Check email results
    // ----------------------------------------

    if (
      clientEmailResult.status === "rejected" ||
      adminEmailResult.status === "rejected"
    ) {
      console.error("Email sending error:", {
        clientEmail:
          clientEmailResult.status === "rejected"
            ? clientEmailResult.reason
            : null,

        adminEmail:
          adminEmailResult.status === "rejected"
            ? adminEmailResult.reason
            : null,
      });

      // The lead has already been safely stored
      // in MongoDB, so we don't lose the inquiry.

      return NextResponse.json(
        {
          success: true,
          message:
            "Your message was received successfully. However, the confirmation email could not be sent.",
          contactId: contact._id.toString(),
        },
        {
          status: 201,
        }
      );
    }

    // ----------------------------------------
    // 7. Everything succeeded
    // ----------------------------------------

    return NextResponse.json(
      {
        success: true,
        message:
          "Your message has been sent successfully. A confirmation email has been sent to you.",
        contactId: contact._id.toString(),
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    // ----------------------------------------
    // 8. Unexpected server error
    // ----------------------------------------

    console.error("Contact API error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Something went wrong while submitting your message. Please try again later.",
      },
      {
        status: 500,
      }
    );
  }
}