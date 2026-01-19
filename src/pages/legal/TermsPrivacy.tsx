import { Layout } from "@/components/layout/Layout";
import { FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const TermsPrivacy = () => {
  return (
    <Layout>
      <div className="bg-background min-h-screen py-16 lg:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl lg:text-4xl font-brand font-semibold text-foreground mb-6">
            Terms of Use, Privacy Policy & Cookies
          </h1>
          
          <p className="text-foreground-muted text-lg leading-relaxed mb-8">
            This page governs the use of the CasaLuma Group website, including data protection, 
            privacy practices, and cookie policies. Please review these terms carefully.
          </p>

          <div className="bg-muted/30 border border-border rounded-lg p-6 lg:p-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-gold" />
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-foreground mb-2">
                  Website Terms, Privacy Policy & Cookies
                </h2>
                <p className="text-foreground-muted text-sm mb-4">
                  PDF Document • Full Legal Terms
                </p>
                <a 
                  href="/legal/CasaLuma_Website_Terms_Privacy_Cookies_FULL.pdf" 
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
        </div>
      </div>
    </Layout>
  );
};

export default TermsPrivacy;
