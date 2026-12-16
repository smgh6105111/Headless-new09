import React from "react";

const Footer = () => {
  return (
    <footer id="footer" className="relative py-8 bg-ip-light text-gray-600">
      <div className="container mx-auto px-4 text-center">
        <div className="copyright text-sm">
          <p>
            © <span className="font-semibold">Copyright</span>{" "}
            <span className="text-ip-primary">iPortfolio</span> All Rights
            Reserved
          </p>
        </div>
        <div className="credits text-xs mt-2">
          Designed by{" "}
          <a href="#" className="hover:text-ip-primary transition-colors">
            BootstrapMade
          </a>{" "}
          |{" "}
          <a href="#" className="hover:text-ip-primary transition-colors">
            DevTools
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
