import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Rate limiting: simple in-memory store (per isolate)
const rateLimit = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW = 60_000; // 1 minute
const RATE_LIMIT_MAX = 5; // max 5 submissions per minute per IP

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimit.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimit.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

// Sanitize string: trim, remove control chars, limit length
function sanitize(val: string, maxLen = 500): string {
  return val.trim().replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "").slice(0, maxLen);
}

const ContactFormSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Invalid email address").max(255),
  phone: z.string().min(7, "Phone is required").max(20),
  address: z.string().max(300).optional(),
  serviceType: z.string().max(200).optional(),
  cleaningServiceType: z.string().max(200).optional(),
  preferredDate: z.string().max(50).optional(),
  preferredTime: z.string().max(50).optional(),
  message: z.string().max(2000).optional(),
  formSource: z.string().min(1).max(200),
  legalAcceptanceTimestamp: z.string().max(100).optional(),
  // Honeypot field — must be empty
  website: z.string().max(0, "Bot detected").optional(),
});

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Rate limiting by IP
    const clientIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("cf-connecting-ip") || "unknown";
    
    if (isRateLimited(clientIp)) {
      return new Response(
        JSON.stringify({ error: "Too many requests. Please try again later." }),
        { status: 429, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const rawBody = await req.json();

    // Validate with Zod
    const parsed = ContactFormSchema.safeParse(rawBody);
    if (!parsed.success) {
      console.error("Validation failed:", parsed.error.flatten().fieldErrors);
      return new Response(
        JSON.stringify({ error: "Invalid form data", details: parsed.error.flatten().fieldErrors }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const formData = parsed.data;

    // Honeypot check (redundant with zod but explicit)
    if (formData.website && formData.website.length > 0) {
      // Silently accept to not reveal detection to bots
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // Sanitize all string fields
    const name = sanitize(formData.name, 100);
    const email = sanitize(formData.email, 255);
    const phone = sanitize(formData.phone, 20);
    const address = formData.address ? sanitize(formData.address, 300) : undefined;
    const serviceType = formData.serviceType ? sanitize(formData.serviceType, 200) : undefined;
    const cleaningServiceType = formData.cleaningServiceType ? sanitize(formData.cleaningServiceType, 200) : undefined;
    const message = formData.message ? sanitize(formData.message, 2000) : "No additional message provided.";
    const formSource = sanitize(formData.formSource, 200);

    console.log("Received validated form submission:", { name, email, formSource });

    const messageContent = message || "No additional message provided.";
    const serviceDisplay = [cleaningServiceType, serviceType]
      .filter(Boolean)
      .join(" | ") || "Not specified";

    // Escape HTML entities to prevent XSS in email
    const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #0B1C2C; padding: 20px; text-align: center;">
          <h1 style="color: #D4AF37; margin: 0;">CasaLuma Group</h1>
          <p style="color: #A2A9B0; margin: 5px 0 0 0;">New ${esc(formSource)} Submission</p>
        </div>
        
        <div style="padding: 30px; background: #f9f9f9;">
          <h2 style="color: #0B1C2C; border-bottom: 2px solid #D4AF37; padding-bottom: 10px;">
            Contact Information
          </h2>
          
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #666; width: 140px;"><strong>Name:</strong></td>
              <td style="padding: 10px 0; color: #333;">${esc(name)}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #666;"><strong>Email:</strong></td>
              <td style="padding: 10px 0; color: #333;">
                <a href="mailto:${esc(email)}" style="color: #D4AF37;">${esc(email)}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #666;"><strong>Phone:</strong></td>
              <td style="padding: 10px 0; color: #333;">
                <a href="tel:${esc(phone)}" style="color: #D4AF37;">${esc(phone)}</a>
              </td>
            </tr>
            ${address ? `
            <tr>
              <td style="padding: 10px 0; color: #666;"><strong>Address:</strong></td>
              <td style="padding: 10px 0; color: #333;">${esc(address)}</td>
            </tr>
            ` : ''}
            <tr>
              <td style="padding: 10px 0; color: #666;"><strong>Service Requested:</strong></td>
              <td style="padding: 10px 0; color: #333;">${esc(serviceDisplay)}</td>
            </tr>
            ${formData.preferredDate ? `
            <tr>
              <td style="padding: 10px 0; color: #666;"><strong>Preferred Date:</strong></td>
              <td style="padding: 10px 0; color: #333;">${esc(formData.preferredDate)}</td>
            </tr>
            ` : ''}
            ${formData.preferredTime ? `
            <tr>
              <td style="padding: 10px 0; color: #666;"><strong>Preferred Time:</strong></td>
              <td style="padding: 10px 0; color: #333;">${esc(formData.preferredTime)}</td>
            </tr>
            ` : ''}
            <tr>
              <td style="padding: 10px 0; color: #666;"><strong>Page Source:</strong></td>
              <td style="padding: 10px 0; color: #333;">${esc(formSource)}</td>
            </tr>
          </table>
          
          <h2 style="color: #0B1C2C; border-bottom: 2px solid #D4AF37; padding-bottom: 10px; margin-top: 30px;">
            Message
          </h2>
          <p style="color: #333; line-height: 1.6; white-space: pre-wrap;">${esc(messageContent)}</p>
        </div>
        
        <div style="background: #0B1C2C; padding: 15px; text-align: center;">
          <p style="color: #A2A9B0; margin: 0; font-size: 12px;">
            This email was sent from the CasaLuma Group website — ${esc(formSource)}
          </p>
        </div>
      </div>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "CasaLuma Group <noreply@casalumagroup.com>",
        to: ["contact@casalumagroup.com"],
        subject: `New ${formSource} from ${name}`,
        html: emailHtml,
        reply_to: email,
      }),
    });

    if (!res.ok) {
      const errorData = await res.text();
      console.error("Resend API error:", errorData);
      throw new Error(`Failed to send email: ${errorData}`);
    }

    const data = await res.json();
    console.log("Email sent successfully:", data);

    return new Response(JSON.stringify({ success: true, data }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error in send-contact-form function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
