import { createTransporter, getFrom } from "@/lib/mailer";
import { handleRecruitment, limitRecruitment } from "@/lib/recruitment";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: Request) {
  return handleRecruitment(request, {
    limit: limitRecruitment,
    send: async mail => {
      const transporter = createTransporter();
      if (!transporter || !getFrom()) throw new Error("Mail service unavailable");
      try {
        const result = await transporter.sendMail({ ...mail, from: getFrom(), disableFileAccess: true, disableUrlAccess: true });
        if (!result.accepted?.length) throw new Error("Recipient not accepted");
      } finally {
        transporter.close();
      }
    },
  });
}
