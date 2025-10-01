import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer"; 
import { Button } from "@/components/ui/button";
import { Heart, Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 flex items-center justify-center px-4 pt-16">
        <div className="text-center max-w-md mx-auto">
          <div className="bg-gradient-primary p-4 rounded-full w-20 h-20 mx-auto mb-8 flex items-center justify-center">
            <Heart className="h-10 w-10 text-white" />
          </div>
          
          <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-foreground mb-4">Page Not Found</h2>
          <p className="text-muted-foreground mb-8 leading-6">
            Sorry, we couldn't find the page you're looking for. The page may have been moved, 
            deleted, or you may have mistyped the URL.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <Button className="btn-gradient group">
                <Home className="w-4 h-4 mr-2" />
                Return to Home
                <ArrowLeft className="w-4 h-4 ml-2 group-hover:-translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button 
              variant="outline" 
              onClick={() => window.history.back()}
            >
              Go Back
            </Button>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default NotFound;
