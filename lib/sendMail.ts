// import nodemailer from "nodemailer";

// export const sendMail = async (
//   subject: string,
//   receiver: string,
//   body: string
// ): Promise<{ success: boolean; message?: string }> => {
//   const transporter = nodemailer.createTransport({
//     host: process.env.NODEMAILER_HOST as string,
//     port: Number(process.env.NODEMAILER_PORT), // ✅ must be number
//     secure: false,
//     auth: {
//       user: process.env.NODEMAILER_EMAIL as string,
//       pass: process.env.NODEMAILER_PASSWORD as string,
//     },
//   });

//   const options = {
//     from: `"Muskan Abid" <${process.env.NODEMAILER_EMAIL}>`, // ✅ fixed template string
//     to: receiver,
//     subject: subject,
//     html: body,
//   };

//   try {
//     await transporter.sendMail(options);
//     return { success: true };
//   } catch (error: any) {
//     return {
//       success: false,
//       message: error.message || "Email sending failed",
//     };
//   }
// };

import nodemailer from "nodemailer";

export const sendMail = async (
  subject: string,
  receiver: string,
  body: string
): Promise<{ success: boolean; message?: string }> => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.NODEMAILER_HOST!,
      port: Number(process.env.NODEMAILER_PORT),
      secure: false, // ⚠️ change below
      auth: {
        user: process.env.NODEMAILER_EMAIL!,
        pass: process.env.NODEMAILER_PASSWORD!,
      },
    });

    const info = await transporter.sendMail({
      from: `"Muskan Abid" <${process.env.NODEMAILER_EMAIL}>`,
      to: receiver,
      subject,
      html: body,
    });

    console.log("MAIL SENT:", info.messageId); // ✅ debug

    return { success: true };
  } catch (error: any) {
    console.error("MAIL ERROR:", error); // ✅ debug
    return {
      success: false,
      message: error.message,
    };
  }
};
