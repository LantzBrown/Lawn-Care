import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Card, CardContent } from "../../components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../../components/ui/accordion";
import { submitToLawnCareAirtable, submitCallToLawnCareAirtable, ContactFormData } from "../../utils/airtable";
import { X, Menu } from "lucide-react";

export const MobileLawnCare: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    number: '',
    email: '',
    address: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Single image for About Us section
  const aboutImage = "https://ik.imagekit.io/lantz/Sabas/Xi%20Landscaping%202.webp?updatedAt=1752862911745";

  const menuItems = [
    { text: "HOME", href: "#HOME" },
    { text: "SERVICES", href: "#SERVICES" },
    { text: "GALLERY", href: "/Lawn-Care-Gallery" },
    { text: "CONTACT", href: "/Lawn-Care-Contact" },
  ];

  const handleAnchorClick = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.getElementById(href.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMenuOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const success = await submitToLawnCareAirtable(formData);
      if (success) {
        setSubmitStatus('success');
        setFormData({ name: '', number: '', email: '', address: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCallClick = async () => {
    try {
      await submitCallToLawnCareAirtable();
    } catch (error) {
      console.error('Failed to log call:', error);
    }
  };

  // Process steps for lawn care
  const processSteps = [
    {
      number: "01",
      title: "Assessment & Consultation",
      description:
        "We evaluate your lawn's current condition, soil quality, and discuss your lawn care goals and preferences for a healthy, beautiful yard.",
      align: "left",
      hasButton: true,
    },
    {
      number: "02",
      title: "Custom Care Plan",
      description:
        "Our experts create a tailored lawn care program including fertilization, weed control, and maintenance schedules based on your lawn's specific needs.",
      align: "right",
      hasButton: false,
    },
    {
      number: "03",
      title: "Treatment & Service",
      description:
        "We implement the care plan with professional-grade treatments, mowing, trimming, and seasonal services to keep your lawn thriving.",
      align: "left",
      hasButton: false,
    },
    {
      number: "04",
      title: "Ongoing Maintenance",
      description:
        "Regular monitoring and maintenance ensure your lawn stays healthy year-round with scheduled treatments and seasonal adjustments.",
      align: "right",
      hasButton: false,
    },
  ];

  // Service categories for lawn care
  const serviceCategories = [
    {
      title: "RESIDENTIAL LAWN CARE",
      description: "Complete lawn care services for your home including mowing, fertilization, weed control, bush trimming, and whatever special care your garden needs",
      image: "https://c.animaapp.com/mdii0hdzXe40MW/img/rectangle-27.png",
    },
    {
      title: "COMMERCIAL LAWN CARE",
      description: "Professional lawn maintenance for businesses, office complexes, and commercial properties.",
      image: "https://c.animaapp.com/mdii0hdzXe40MW/img/rectangle-17.png",
    },
    {
      title: "SEASONAL SERVICES",
      description: "Specialized seasonal lawn care including overseeding, winter preparation, etc.",
      image: "https://c.animaapp.com/mdii0hdzXe40MW/img/rectangle-18.png",
    },
  ];

  // FAQ data for lawn care
  const faqData = [
    {
      question: "How often should I have my lawn mowed?",
      answer: "We recommend weekly mowing during growing season (spring/summer) and bi-weekly during slower growth periods. We'll adjust the schedule based on your lawn's needs.",
    },
    {
      question: "Do you provide fertilization services?",
      answer: "Yes, we offer comprehensive fertilization programs tailored to your lawn's specific needs and the Sacramento climate for optimal growth and health.",
    },
    {
      question: "What about weed control?",
      answer: "Yes, we offer comprehensive weed control including pre-emergent and post-emergent treatments to keep your lawn weed-free throughout the season.",
    },
    {
      question: "Can you help with brown spots and bare patches?",
      answer: "Absolutely! We diagnose the cause of lawn problems and provide targeted treatments including overseeding, soil amendments, and disease control.",
    },
    {
      question: "Do you offer bush trimming and hedge maintenance?",
      answer: "Yes, we provide professional bush trimming, hedge shaping, and shrub maintenance to keep your landscape looking neat and healthy.",
    },
    {
      question: "What's included in your lawn care packages?",
      answer: "Our packages typically include mowing, edging, trimming, fertilization, weed control, and seasonal services. We customize packages based on your specific needs.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section id="HOME" className="relative w-full h-screen">
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <img
          className="w-full h-full object-cover"
          alt="Beautiful lawn landscape"
          src="https://ik.imagekit.io/lantz/Sabas/Screenshot%202025-08-12%20at%202.00.34%E2%80%AFPM.png"
          loading="eager"
          decoding="async"
        />

        {/* Header */}
        <header className="absolute top-0 left-0 w-full z-20">
          <div className="flex justify-between items-center p-4">
            <Link to="/" className="font-['Inter',Helvetica] font-bold text-white text-xl tracking-[0] leading-[normal]">
              XI Landscaping
            </Link>
            
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white p-2"
            >
              {menuOpen ? <X className="w-[30px] h-[30px]" /> : <Menu className="w-[37px] h-[38px]" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="fixed inset-0 bg-[#202e13] bg-opacity-95 z-50 flex flex-col items-center justify-center">
              <button 
                onClick={() => setMenuOpen(false)}
                className="absolute top-[12px] right-4 text-white p-2"
              >
                <X className="w-[30px] h-[30px]" />
              </button>
              <div className="flex flex-col items-center space-y-8">
                {menuItems.map((item, index) => (
                  item.href.startsWith('#') ? (
                    <button
                      key={index}
                      onClick={() => {
                        handleAnchorClick(item.href);
                        setMenuOpen(false);
                      }}
                      className="font-['Inter',Helvetica] font-semibold text-white text-[22px] tracking-[0] leading-[normal] hover:underline"
                    >
                      {item.text}
                    </button>
                  ) : (
                    <Link
                      key={index}
                      to={item.href}
                      className="font-['Inter',Helvetica] font-semibold text-white text-[22px] tracking-[0] leading-[normal] hover:underline"
                      onClick={() => {
                        setMenuOpen(false);
                        window.scrollTo(0, 0);
                      }}
                    >
                      {item.text}
                    </Link>
                  )
                ))}
              </div>
            </div>
          )}
        </header>

        {/* Hero Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
          <h1 className="font-semibold text-light-gray text-5xl mb-2">
            THE BEST LAWN ON THE BLOCK
          </h1>
          <h2 className="font-normal text-white text-4xl mb-4">
            PERSONALIZED LAWN MAINTENANCE
          </h2>

          <p className="font-normal text-[#d6d6d6] text-lg mx-auto mb-8">
            Professional lawn care services in Sacramento for 20+ years.<br />
            Instead of spending the day frustrated in the garden, we'll take care of it, while you spend your day how you want.
          </p>
        </div>

        {/* CTA Buttons - Moved to bottom of hero */}
        <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center space-y-4 px-4 z-10">
          <a href="#contact-form">
            <Button className="h-[60px] w-[200px] bg-[#202e13] hover:bg-[#2a3b1a] rounded-none">
              <span className="font-semibold text-white text-xl">
                Free Estimate
              </span>
            </Button>
          </a>
          <a 
            href="tel:+19164202271" 
            className="font-bold text-white text-2xl underline"
            onClick={handleCallClick}
          >
            (916) 420-2271
          </a>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact-form" className="w-full py-12" style={{ backgroundColor: '#202e13' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-semibold text-white text-3xl text-center mb-8">
              GET YOUR <span className="text-[#d6d6d6]">FREE</span> ESTIMATE
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  type="text"
                  name="name"
                  placeholder="Full Name *"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="h-[50px] bg-white border-none rounded-none text-[16px] placeholder:text-gray-500"
                />
              </div>
              <div>
                <Input
                  type="tel"
                  name="number"
                  placeholder="Phone Number *"
                  value={formData.number}
                  onChange={handleInputChange}
                  required
                  className="h-[50px] bg-white border-none rounded-none text-[16px] placeholder:text-gray-500"
                />
              </div>
              <div>
                <Input
                  type="email"
                  name="email"
                  placeholder="Email Address *"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="h-[50px] bg-white border-none rounded-none text-[16px] placeholder:text-gray-500"
                />
              </div>
              <div>
                <Input
                  type="text"
                  name="address"
                  placeholder="Property Address *"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="h-[50px] bg-white border-none rounded-none text-[16px] placeholder:text-gray-500"
                />
              </div>
              <div>
                <Textarea
                  name="message"
                  placeholder="Tell us about your lawn care needs..."
                  value={formData.message}
                  onChange={handleInputChange}
                  className="h-[120px] bg-white border-none rounded-none text-[16px] placeholder:text-gray-500 resize-none"
                />
              </div>
              
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full h-[50px] bg-white hover:bg-gray-100 text-[#202e13] rounded-none font-semibold text-lg"
              >
                {isSubmitting ? 'Sending...' : 'Get Free Estimate'}
              </Button>
              
              {submitStatus === 'success' && (
                <p className="text-green-400 text-center mt-4">Thank you! We'll contact you soon.</p>
              )}
              {submitStatus === 'error' && (
                <p className="text-red-400 text-center mt-4">Something went wrong. Please try again.</p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Experience Cards and Reviews Section */}
      <section className="w-full py-12" style={{ backgroundColor: '#EEEEDE' }}>
        <div className="container mx-auto px-4">
          {/* Experience Cards */}
          <div className="grid grid-cols-1 gap-4 mb-8">
            <Card className="bg-[#202e13] text-white border-none">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold mb-1">20+</div>
                <div className="text-sm text-gray-300">Years of Experience</div>
              </CardContent>
            </Card>
            <Card className="bg-[#202e13] text-white border-none">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold mb-1 flex items-center justify-center">
                  5.0 <span className="text-yellow-400 ml-1">★</span>
                </div>
                <div className="text-sm text-gray-300">Customer Rating</div>
              </CardContent>
            </Card>
            <Card className="bg-[#202e13] text-white border-none">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold mb-1">50+</div>
                <div className="text-sm text-gray-300">Happy Customers</div>
              </CardContent>
            </Card>
          </div>
          
          {/* Customer Reviews Section */}
          <div className="w-full">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">What Our Customers Say</h3>
            <div className="space-y-4">
              {/* Mike Merri Review */}
              <Card className="bg-[#EEEEDE] border border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 bg-[#202e13] rounded-full flex items-center justify-center text-white font-bold text-sm">
                      M
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">Mike Merri</div>
                      <div className="flex text-yellow-400 text-xs">
                        ★★★★★
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm">
                    "They're a great family-run business—always respectful, responsive, and easy to communicate with. Their attention to detail, quality of work, and overall tidiness are consistently excellent. I primarily use them for regular mow-and-blow service, but they've always been happy to accommodate special requests as they come up. I recommended XI to both my parents and my brother, and now they're using them too. Highly recommend!"
                  </p>
                </CardContent>
              </Card>
              
              {/* Elizabeth Dow Review */}
              <Card className="bg-[#EEEEDE] border border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 bg-[#202e13] rounded-full flex items-center justify-center text-white font-bold text-sm">
                      E
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">Elizabeth Dow</div>
                      <div className="flex text-yellow-400 text-xs">
                        ★★★★★
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm">
                    "We've used XI for our lawn services for two years now as they were recommended to us by our neighbors. Super reliable service, easy to communicate with, and accommodative of requests. I appreciate being able to ask them to check things out, like when one of our sprinklers wasn't working properly. They are flexible, will service more in the summer and cut back in the winter when things don't grow as fast. Would recommend to anyone who needs lawn care."
                  </p>
                </CardContent>
              </Card>
              
              {/* Lantz Brown Review */}
              <Card className="bg-[#EEEEDE] border border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 bg-[#202e13] rounded-full flex items-center justify-center text-white font-bold text-sm">
                      L
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">Lantz Brown</div>
                      <div className="flex text-yellow-400 text-xs">
                        ★★★★★
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm">
                    "I've been working with Sábás (the owners son) for a bit now and he is an awesome dude. They're extremely hard working and do more than expected, I'd highly recommend XI Landscaping."
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="ABOUT US" className="w-full py-12" style={{ backgroundColor: '#EEEEDE' }}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-semibold text-[#202e13] text-4xl mb-6">
              ABOUT US
            </h2>
          </div>
          
          <div className="mb-8">
            <div className="relative w-full h-[400px] rounded-lg overflow-hidden mb-6">
              <img
                className="w-full h-full object-cover"
                alt="Professional landscaping services"
                src={aboutImage}
                loading="lazy"
                decoding="async"
              />
            </div>
            
            <p className="font-normal text-[#202e13] text-lg leading-relaxed mb-4">
              With over 20 years of experience in Sacramento, we provide comprehensive lawn care services 
              including regular mowing, fertilization, weed control, bush trimming, and seasonal maintenance.
            </p>
            
            <p className="font-normal text-[#202e13] text-lg leading-relaxed mb-8">
              From residential properties to commercial landscapes, we tailor our services to meet your specific 
              needs and budget. Let us take care of your lawn so you can enjoy a pristine outdoor space.
            </p>
            

            

          </div>

          <div className="text-center">
            <a href="#contact-form">
              <Button className="w-[200px] h-[50px] bg-[#202e13] hover:bg-[#2d3e1e] rounded-none">
                <span className="font-semibold text-white text-lg">
                  Contact Us
                </span>
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="SIMPLE STEPS" className="w-full bg-[#202e13] py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-semibold text-white text-4xl">
              SIMPLE STEPS FOR <span className="text-[#d6d6d6]">LAWN CARE</span> SERVICES
            </h2>
          </div>

          {/* Process Steps */}
          <div className="space-y-8">
            {processSteps.map((step, index) => (
              <Card key={index} className="bg-transparent border-none shadow-none">
                <CardContent className="p-0">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-[80px] h-[80px] border-2 border-white rounded-full flex items-center justify-center">
                        <span className="font-bold text-white text-2xl">
                          {step.number}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 pt-2">
                      <h3 className="font-semibold text-white text-xl mb-3">
                        {step.title}
                      </h3>
                      <p className="font-normal text-[#d6d6d6] text-base leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>



      {/* CTA Section */}
      <section className="relative w-full h-[300px] bg-[url(https://c.animaapp.com/mdii0hdzXe40MW/img/mountain-view-image.png)] bg-cover bg-center">
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="px-4 text-white relative z-10 h-full flex flex-col justify-center items-center text-center">
          <h2 className="font-semibold text-white text-3xl mb-6">
            READY FOR A<br />
            PERFECT LAWN?
          </h2>

          <a href="#contact-form">
            <Button className="w-[156px] h-[41px] bg-white rounded-none hover:bg-white">
              <span className="font-['Inter',Helvetica] font-semibold text-[#202e13] text-2xl">
                Contact Us
              </span>
            </Button>
          </a>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="FAQ" className="w-full py-12" style={{ backgroundColor: '#EEEEDE' }}>
        <div className="container mx-auto px-4">
          {/* Section Title */}
          <div className="text-center mb-8">
            <h2 className="font-semibold text-[#202e13] text-3xl mb-4">
              FREQUENTLY <span className="text-[#6e6e6e]">ASKED</span> QUESTIONS
            </h2>
          </div>

          {/* Image */}
          <div className="mb-8">
            <img
              className="w-full h-[250px] object-cover rounded-lg"
              alt="Lawn care services"
              src="https://c.animaapp.com/mdii0hdzXe40MW/img/mountain-view-image.png"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* FAQ */}
          <div>
            <Accordion type="single" collapsible className="w-full">
              {faqData.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b border-[#202e13] border-opacity-20">
                  <AccordionTrigger className="text-left font-semibold text-[#202e13] text-lg py-4 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="font-normal text-[#6e6e6e] text-base leading-relaxed pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative w-full bg-ligth-gray py-8">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-start mb-8">
            <h3 className="font-['Inter',Helvetica] font-bold text-[#202e13] text-[22px] tracking-[0] leading-[normal]">
              XI Landscaping
            </h3>
            <div>
              <h4 className="font-['Inter',Helvetica] font-semibold text-[#202e13] text-[15px] tracking-[0] leading-[normal] whitespace-nowrap mb-4">
                SITEMAP
              </h4>

              <nav className="flex flex-col gap-2">
                <Link
                  to="/"
                  className="font-['Inter',Helvetica] font-normal text-[#202e13] text-[14px] tracking-[0] leading-[normal] hover:underline"
                  onClick={() => window.scrollTo(0, 0)}
                >
                  HOME
                </Link>
                <Link
                  to="/services"
                  className="font-['Inter',Helvetica] font-normal text-[#202e13] text-[14px] tracking-[0] leading-[normal] hover:underline"
                  onClick={() => window.scrollTo(0, 0)}
                >
                  SERVICES
                </Link>
                <Link
                  to="/gallery"
                  className="font-['Inter',Helvetica] font-normal text-[#202e13] text-[14px] tracking-[0] leading-[normal] hover:underline"
                  onClick={() => window.scrollTo(0, 0)}
                >
                  GALLERY
                </Link>
                <Link
                  to="/contact"
                  className="font-['Inter',Helvetica] font-normal text-[#202e13] text-[14px] tracking-[0] leading-[normal] hover:underline"
                  onClick={() => window.scrollTo(0, 0)}
                >
                  CONTACT
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};