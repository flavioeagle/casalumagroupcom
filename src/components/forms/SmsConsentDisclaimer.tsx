import { Checkbox } from "@/components/ui/checkbox";

interface SmsConsentDisclaimerProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  variant?: "light" | "dark";
}

export const SmsConsentDisclaimer = ({
  checked,
  onCheckedChange,
  variant = "dark",
}: SmsConsentDisclaimerProps) => {
  const textClass = variant === "dark" 
    ? "text-foreground-muted" 
    : "text-slate-500";

  return (
    <div className="space-y-2">
      <div className="flex items-start gap-3">
        <Checkbox 
          id="smsConsent"
          checked={checked}
          onCheckedChange={(checked) => onCheckedChange(checked === true)}
          className="mt-0.5 border-gold/50 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
        />
        <label 
          htmlFor="smsConsent" 
          className={`text-xs ${textClass} leading-relaxed cursor-pointer`}
        >
          Optional: By providing your phone number, you consent to receive calls and SMS messages from CasaLuma Group or its affiliated services regarding your request, services or updates. Message and data rates may apply. Message frequency may vary. Reply STOP to opt out or HELP for assistance. Consent is not a condition of purchase.
        </label>
      </div>
    </div>
  );
};
