import { supabase } from "@/integrations/supabase/client";
import { getLeadOrigin } from "@/lib/leadOrigin";

interface LeadData {
  name: string;
  email: string;
  phone: string;
  service_type?: string;
  message?: string;
  address?: string;
  preferred_date?: string;
  preferred_time?: string;
  form_source: string;
}

/**
 * Saves a lead to the database. This runs independently of email delivery
 * so no inquiry is lost even if email fails.
 */
export const saveLead = async (data: LeadData) => {
  try {
    const { error } = await supabase.from("leads").insert({
      name: data.name,
      email: data.email,
      phone: data.phone,
      service_type: data.service_type || null,
      message: data.message || null,
      address: data.address || null,
      preferred_date: data.preferred_date || null,
      preferred_time: data.preferred_time || null,
      form_source: data.form_source,
      // Lead origin: page URL, session UTMs, service taxonomy ID (city_id null for now)
      ...getLeadOrigin(data.service_type),
    });

    if (error) {
      console.error("Failed to save lead to database:", error);
    }
  } catch (err) {
    // Silently fail — email is the primary delivery, DB is the safety net
    console.error("Lead save error:", err);
  }
};
