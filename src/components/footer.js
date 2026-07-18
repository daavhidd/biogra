import React from "react";
const currentYear = new Date().getFullYear();
function Footer() {
  return (
    <footer className="mt-16 border-t py-4 text-center text-gray-900">
      © {currentYear} ABSU. All rights reserved.
    </footer>
  );
}

export default Footer;
