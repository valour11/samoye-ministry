import { Church, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-secondary/50 border-t border-border pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Church className="w-6 h-6 text-primary" />
            <span className="font-heading text-xl font-semibold">Grace & Truth</span>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            A community dedicated to sharing the love of Christ and serving our neighbors with grace and truth.
          </p>
          <div className="flex gap-4">
            <Facebook className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            <Twitter className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            <Instagram className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="font-heading text-lg font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-colors">About Pastor John</Link></li>
            <li><Link to="/#services" className="hover:text-primary transition-colors">Service Times</Link></li>
            <li><Link to="/#beliefs" className="hover:text-primary transition-colors">Our Beliefs</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-lg font-semibold mb-6">Ministries</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li>Youth Ministry</li>
            <li>Worship Team</li>
            <li>Community Outreach</li>
            <li>Bible Study Groups</li>
            <li>Marriage Counseling</li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-lg font-semibold mb-6">Contact Info</h4>
          <ul className="space-y-4 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <span>123 Grace Lane, Faith City, ST 12345</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary shrink-0" />
              <span>(555) 123-4567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-primary shrink-0" />
              <span>office@graceandtruth.org</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-border text-center text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Grace & Truth Ministry. All rights reserved.</p>
      </div>
    </footer>
  );
}
