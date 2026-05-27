import { Facebook, Twitter, Instagram, Linkedin, GraduationCap, Phone, Mail, MapPin , Heart} from 'lucide-react';
import logo from '../assets/Impact Logo white no bg.png';



export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand */}
          <div >
            <div className="flex items-center mb-4">
              <img 
                src={logo}
                alt="Impact English Academy"
                className="h-18 w-auto"
              />
            </div>
            <p className="text-gray-400">
              Empowering global communication through expert English language education.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Impact Civitas (Pvt) Ltd</li>
              <li>No. 122/1, Hakmana Road,</li>
              <li>Deiyandara,</li>
              <li>Matara, Sri Lanka</li>
              <li>info@impactacademy.com</li>
              <li>+94 77 422 5570</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
            <ul className="space-y-4 flex flex-col">
              <li>
                <a href="https://www.facebook.com/share/1D3GnDWTCP/?mibextid=wwXIfr" className="flex items-center space-x-2 text-gray-400 hover:text-[#006400]">
                  <Facebook className="h-5 w-5" />
                  <span>Facebook</span>
                </a>
              </li>
              <li>
                <a href="https://www.tiktok.com/@impact.english4?_r=1&_t=ZS-92xVkHN6YtE" className="flex items-center space-x-2 text-gray-400 hover:text-[#006400]">
                  <Heart className="h-5   w-5" />
                  <span>TikTok</span>
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/impactenglishsrilanka" className="flex items-center space-x-2 text-gray-400 hover:text-[#006400]">
                  <Instagram className="h-5 w-5" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center space-x-2 text-gray-400 hover:text-[#006400]">
                  <Linkedin className="h-5 w-5" />
                  <span>LinkedIn</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          {/* <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-[#F2CF1D]">FAQs</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#F2CF1D]">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#F2CF1D]">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#F2CF1D]">Contact Us</a></li>
            </ul>
          </div> */}

          {/* Contact */}
          
        </div>

        {/* Social Links & Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} Impact Academy | Development & Design by Prime Regal Solutions.
            </div>
            {/* <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-[#006400]">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#006400]">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#006400]">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#006400]">
                <Linkedin className="h-5 w-5" />
              </a>
            </div> */}
          </div>
        </div>
      </div>
    </footer>
  );
}