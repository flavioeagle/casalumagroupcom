import { HomeMaintenanceLeadForm } from "@/components/forms/HomeMaintenanceLeadForm";

export const LeadFormSection = () => {
  return (
    <section 
      id="lead-form-section" 
      className="py-20 bg-background-light transition-all duration-500 [&.cta-highlight]:ring-2 [&.cta-highlight]:ring-gold/30 [&.cta-highlight]:ring-offset-4"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Protect Your Home Today
            </h2>
            <p className="text-foreground-muted text-lg">
              Schedule your free home maintenance assessment and discover how CasaLuma can help you prevent costly repairs.
            </p>
          </div>
          
          <HomeMaintenanceLeadForm variant="light" showTitle={false} />
        </div>
      </div>
    </section>
  );
};
