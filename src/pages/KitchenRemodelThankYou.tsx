import { useState, useRef } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { CheckCircle, Upload, Camera, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

const KitchenRemodelThankYou = () => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadedCount, setUploadedCount] = useState(0);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    let count = 0;

    for (const file of Array.from(files)) {
      const ext = file.name.split(".").pop();
      const path = `uploads/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

      const { error } = await supabase.storage.from("kitchen-photos").upload(path, file, {
        cacheControl: "3600",
        upsert: false,
      });

      if (!error) count++;
    }

    setUploadedCount((prev) => prev + count);
    setUploading(false);

    toast({
      title: `${count} photo${count !== 1 ? "s" : ""} uploaded!`,
      description: "Our team will review your kitchen photos.",
    });

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <Layout>
      <section className="min-h-[80vh] flex items-center justify-center bg-background py-32">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-gold/10 flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-gold" />
            </div>

            <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Thank You!<br />
              <span className="text-gold-gradient">Your Kitchen Consultation Request Was Received.</span>
            </h1>

            <p className="text-foreground-muted text-lg leading-relaxed mb-4 max-w-lg mx-auto">
              Our team will review your project and contact you shortly to schedule your consultation.
            </p>
            <p className="text-foreground-muted text-base leading-relaxed mb-10 max-w-lg mx-auto">
              Financing options may be discussed after your project estimate is completed.
            </p>

            {/* Photo Upload Section */}
            <div className="card-premium rounded-2xl p-8 mb-8">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center">
                <Camera className="w-7 h-7 text-gold" />
              </div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-3">
                Upload Photos of Your Kitchen
              </h2>
              <p className="text-foreground-muted mb-6">
                Help us prepare a more accurate estimate by sharing photos of your current kitchen.
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleUpload}
              />

              <Button
                variant="gold"
                size="lg"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
              >
                {uploading ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-background border-t-transparent" />
                    Uploading…
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Upload className="w-5 h-5" />
                    Upload Kitchen Photos
                  </span>
                )}
              </Button>

              {uploadedCount > 0 && (
                <p className="text-gold text-sm mt-4">
                  ✓ {uploadedCount} photo{uploadedCount !== 1 ? "s" : ""} uploaded successfully
                </p>
              )}
            </div>

            <Button variant="outline" size="lg" asChild className="border-gold/40 text-foreground hover:bg-gold/10">
              <Link to="/kitchen-remodel" className="flex items-center gap-2">
                Back to Kitchen Packages <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default KitchenRemodelThankYou;
