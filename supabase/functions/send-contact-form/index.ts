import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface ContactFormRequest {
  name: string;
  email: string;
  phone: string;
  address?: string;
  serviceType?: string;
  cleaningServiceType?: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
  formSource: string;
  legalAcceptanceTimestamp?: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const formData: ContactFormRequest = await req.json();
    
    console.log("Received form submission:", {
      name: formData.name,
      email: formData.email,
      formSource: formData.formSource,
    });

    if (!formData.name || !formData.email || !formData.phone) {
      console.error("Missing required fields");
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }
    
    const messageContent = formData.message || "No additional message provided.";

    // Combine service types for display
    const serviceDisplay = [formData.cleaningServiceType, formData.serviceType]
      .filter(Boolean)
      .join(" | ") || "Not specified";

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #0B1C2C; padding: 20px; text-align: center;">
          <h1 style="color: #D4AF37; margin: 0;">CasaLuma Group</h1>
          <p style="color: #A2A9B0; margin: 5px 0 0 0;">New ${formData.formSource} Submission</p>
        </div>
        
        <div style="padding: 30px; background: #f9f9f9;">
          <h2 style="color: #0B1C2C; border-bottom: 2px solid #D4AF37; padding-bottom: 10px;">
            Contact Information
          </h2>
          
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #666; width: 140px;"><strong>Name:</strong></td>
              <td style="padding: 10px 0; color: #333;">${formData.name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #666;"><strong>Email:</strong></td>
              <td style="padding: 10px 0; color: #333;">
                <a href="mailto:${formData.email}" style="color: #D4AF37;">${formData.email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #666;"><strong>Phone:</strong></td>
              <td style="padding: 10px 0; color: #333;">
                <a href="tel:${formData.phone}" style="color: #D4AF37;">${formData.phone}</a>
              </td>
            </tr>
            ${formData.address ? `
            <tr>
              <td style="padding: 10px 0; color: #666;"><strong>Address:</strong></td>
              <td style="padding: 10px 0; color: #333;">${formData.address}</td>
            </tr>
            ` : ''}
            <tr>
              <td style="padding: 10px 0; color: #666;"><strong>Service Requested:</strong></td>
              <td style="padding: 10px 0; color: #333;">${serviceDisplay}</td>
            </tr>
            ${formData.preferredDate ? `
            <tr>
              <td style="padding: 10px 0; color: #666;"><strong>Preferred Date:</strong></td>
              <td style="padding: 10px 0; color: #333;">${formData.preferredDate}</td>
            </tr>
            ` : ''}
            ${formData.preferredTime ? `
            <tr>
              <td style="padding: 10px 0; color: #666;"><strong>Preferred Time:</strong></td>
              <td style="padding: 10px 0; color: #333;">${formData.preferredTime}</td>
            </tr>
            ` : ''}
            <tr>
              <td style="padding: 10px 0; color: #666;"><strong>Page Source:</strong></td>
              <td style="padding: 10px 0; color: #333;">${formData.formSource}</td>
            </tr>
          </table>
          
          <h2 style="color: #0B1C2C; border-bottom: 2px solid #D4AF37; padding-bottom: 10px; margin-top: 30px;">
            Message
          </h2>
          <p style="color: #333; line-height: 1.6; white-space: pre-wrap;">${messageContent}</p>
        </div>
        
        <div style="background: #0B1C2C; padding: 15px; text-align: center;">
          <p style="color: #A2A9B0; margin: 0; font-size: 12px;">
            This email was sent from the CasaLuma Group website — ${formData.formSource}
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
        subject: `New ${formData.formSource} from ${formData.name}`,
        html: emailHtml,
        reply_to: formData.email,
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
