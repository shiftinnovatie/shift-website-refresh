import { motion } from "framer-motion";
import shiftLogo from "@/assets/shift-logo.png";

export const Footer = () => {
  return (
    <footer className="bg-footer text-footer-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex rounded-lg bg-background px-3 py-2 mb-4">
              <img src={shiftLogo} alt="Logo Shift Innovatie" className="h-10" />
            </div>
            <p className="text-footer-foreground/80">
              Jonge Denkers, Slimme Oplossingen op maat voor elk vraagstuk.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-bold mb-4">Direct naar</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#services"
                  className="text-footer-foreground/80 hover:text-footer-foreground transition-colors"
                >
                  Diensten
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-footer-foreground/80 hover:text-footer-foreground transition-colors"
                >
                  Over ons
                </a>
              </li>
              <li>
                <a
                  href="#consultants"
                  className="text-footer-foreground/80 hover:text-footer-foreground transition-colors"
                >
                  Consultants
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-footer-foreground/80 hover:text-footer-foreground transition-colors"
                >
                  Veelgestelde vragen
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-footer-foreground/80 hover:text-footer-foreground transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-footer-foreground/80">
              <li>Utrecht, Nederland</li>
              <li>
                <a
                  href="mailto:info@shift-innovatie.nl"
                  className="hover:text-footer-foreground transition-colors"
                >
                  info@shift-innovatie.nl
                </a>
              </li>
              <li>
                <a
                  href="https://nl.linkedin.com/company/shift-innovatie"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-footer-foreground transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="border-t border-footer-foreground/20 pt-8 text-center text-footer-foreground/80">
          <p>
            &copy; {new Date().getFullYear()} Shift Innovatie. Alle rechten voorbehouden.
          </p>
          <p className="mt-2">KVK-nummer: 51212951</p>
        </div>
      </div>
    </footer>
  );
};
