import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { FileText, ChevronRight } from "lucide-react";

const legalPages = [
  {
    title: "Home Maintenance Master Agreement",
    description: "Official service agreement for CasaLuma Home Maintenance Plans.",
    href: "/legal/home-maintenance-agreement",
  },
  {
    title: "Terms of Use, Privacy Policy & Cookies",
    description: "Website usage terms, data protection, and cookie policies.",
    href: "/legal/terms-privacy",
  },
  {
    title: "Independent Contractor Agreement",
    description: "Terms and conditions for service providers and partners.",
    href: "/legal/contractor-terms",
  },
  {
    title: "Preventive Maintenance – Scope & Exclusions",
    description: "Service scope, visit frequency, and exclusions for maintenance plans.",
    href: "/legal/service-scope",
  },
];

const LegalIndex = () => {
  return (
    <Layout>
      <div className="bg-background min-h-screen py-16 lg:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl lg:text-4xl font-brand font-semibold text-foreground mb-4">
            Legal
          </h1>
          
          <p className="text-foreground-muted text-lg leading-relaxed mb-12">
            Access all legal documents, agreements, and policies for CasaLuma Group services.
          </p>

          <div className="space-y-4">
            {legalPages.map((page) => (
              <Link 
                key={page.href} 
                to={page.href}
                className="block bg-muted/30 border border-border rounded-lg p-6 hover:border-gold/30 hover:bg-muted/50 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-gold" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-foreground mb-1">
                      {page.title}
                    </h2>
                    <p className="text-foreground-muted text-sm">
                      {page.description}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-foreground-muted" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default LegalIndex;
