import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";

/** /full-renovation has no page of its own: it sends visitors to /remodel. */
const FullRenovationRedirect = () => {
  const navigate = useNavigate();
  useEffect(() => {
    navigate("/remodel", { replace: true });
  }, [navigate]);

  // Shown only in the prerendered HTML, before the redirect runs.
  return (
    <Layout>
      <section className="pt-40 pb-32 bg-background text-center">
        <Link to="/remodel" className="text-gold text-lg hover:underline">
          Continue to Home Remodeling
        </Link>
      </section>
    </Layout>
  );
};

export default FullRenovationRedirect;
