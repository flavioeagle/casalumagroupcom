import { Layout } from "@/components/layout/Layout";
import { FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const ServiceScope = () => {
  return (
    <Layout>
      <div className="bg-background min-h-screen py-16 lg:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl lg:text-4xl font-brand font-semibold text-foreground mb-6">
            Preventive Maintenance – Scope & Exclusions
          </h1>
          
          <p className="text-foreground-muted text-lg leading-relaxed mb-8">
            This document defines what is included and excluded in our preventive home maintenance plans. 
            It outlines the scope of services, visit frequency, and specific exclusions that apply to 
            all maintenance agreements.
          </p>

          <div className="bg-muted/30 border border-border rounded-lg p-6 lg:p-8 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-gold" />
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-foreground mb-2">
                  Home Maintenance Master Agreement
                </h2>
                <p className="text-foreground-muted text-sm mb-4">
                  PDF Document • Service Scope Details
                </p>
                <a 
                  href="/legal/CasaLuma_Home_Maintenance_Master_Agreement_GA_FINAL_DETAILED.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="gap-2">
                    <Download className="w-4 h-4" />
                    View / Download PDF
                  </Button>
                </a>
              </div>
            </div>
          </div>

          <div className="bg-gold/5 border border-gold/20 rounded-lg p-6">
            <p className="text-foreground text-sm leading-relaxed">
              <strong>Detailed service scope, visit frequency, and exclusions are defined in Exhibits A, B and C</strong> 
              {" "}of the Home Maintenance Master Agreement.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ServiceScope;
