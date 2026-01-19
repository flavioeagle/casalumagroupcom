import { HomeMaintenanceLeadForm } from "@/components/forms/HomeMaintenanceLeadForm";

export const LeadFormSection = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">
              Protect Your Home Today
            </h2>
            <p className="text-slate-600 text-lg">
              Schedule your free home maintenance assessment and discover how CasaLuma can help you prevent costly repairs.
            </p>
          </div>
          
          <HomeMaintenanceLeadForm variant="light" showTitle={false} />
        </div>
      </div>
    </section>
  );
};
