import React from "react";
import india from "./assets/india.png";
import nike from "./assets/nike.png";

const Footer = () => {
  return (
    <footer className="bg-gray-100 py-10 mt-10">
      <div className="max-w-6xl mx-auto px-6">
        <img className="w-20 h-20 mb-20"  src={nike}/>
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {/* Resources */}
          <div>
            <h6 className="font-semibold text-lg mb-4">Resources</h6>
            <ul className="space-y-3 text-gray-700">
              <li>Find A Store</li>
              <li>Become A Member</li>
              <li>Running Shoe Finder</li>
              <li>Product Advice</li>
              <li>Send Us Feedback</li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h6 className="font-semibold text-lg mb-4">Help</h6>
            <ul className="space-y-3 text-gray-700">
              <li>Get Help</li>
              <li>Order Status</li>
              <li>Delivery</li>
              <li>Returns</li>
              <li>Payment Options</li>
              <li>Nike.com Inquiries</li>
              <li>All Other Inquiries</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h6 className="font-semibold text-lg mb-4">Company</h6>
            <ul className="space-y-3 text-gray-700">
              <li>About Nike</li>
              <li>News</li>
              <li>Careers</li>
              <li>Investors</li>
              <li>Sustainability</li>
              <li>Impact</li>
              <li>Report Concern</li>
            </ul>
          </div>

          {/* India Flag */}
          <div className="flex justify-center md:justify-end items-start">
            <img
              src={india}
              alt="India"
              className="w-20 h-12 object-contain"
            />
          </div>
        </div>

        {/* Divider Line */}
        <hr className="my-8 border-gray-300" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 gap-3">
          <p>© 2025 Nike. All Rights Reserved.</p>
          <ul className="flex flex-wrap justify-center gap-5">
            <li>Guides</li>
            <li>Terms of Sale</li>
            <li>Terms of Use</li>
            <li>Privacy Policy</li>
            <li>Privacy Settings</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
