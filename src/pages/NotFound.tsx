import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
  return (
    <Layout>
      <section className="min-h-[70vh] flex items-center justify-center bg-background relative">
        <div className="absolute inset-0 hero-rays opacity-30" />
        
        <motion.div 
          className="text-center px-4 relative z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-8xl md:text-9xl font-serif font-bold text-gold-gradient">404</span>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-6 mb-4">
            Page Not Found
          </h1>
          <p className="text-foreground-muted text-lg mb-8 max-w-md mx-auto">
            We couldn't find the page you're looking for. It may have been moved or no longer exists.
          </p>
          <Button asChild variant="gold" size="lg">
            <Link to="/" className="flex items-center gap-2">
              <Home className="w-5 h-5" />
              Return to Home
            </Link>
          </Button>
        </motion.div>
      </section>
    </Layout>
  );
};

export default NotFound;
