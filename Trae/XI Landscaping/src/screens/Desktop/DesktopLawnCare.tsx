import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../../components/ui/accordion";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { submitToLawnCareAirtable, submitCallToLawnCareAirtable } from "../../utils/airtable";
import type { ContactFormData } from "../../utils/airtable";

export const DesktopLawnCare: React.FC = () => {
  // Single image for About Us section
  const aboutImage = "https://ik.imagekit.io/lantz/Sabas/Xi%20Landscaping%204.webp?updatedAt=1752862911418";

  // Contact form state
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    number: '',
    email: '',
    address: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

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
      console.error('Error tracking call:', error);
    }
  };

  // Process steps for lawn care
  const processSteps = [
    {
      number: "01",
      title: "Assessment & Consultation",
      description:
        "We evaluate your lawn's current condition, soil quality, and discuss your lawn care goals and preferences for a healthy, beautiful yard.",
      textColor: "text-white",
      bgColor: "bg-transparent",
    },
    {
      number: "02",
      title: "Custom Care Plan",
      description:
        "Our experts create a tailored lawn care program including fertilization, weed control, and maintenance schedules based on your lawn's specific needs.",
      textColor: "text-white",
      bgColor: "bg-transparent",
    },
    {
      number: "03",
      title: "Treatment & Service",
      description:
        "We implement the care plan with professional-grade treatments, mowing, trimming, and seasonal services to keep your lawn thriving.",
      textColor: "text-white",
      bgColor: "bg-transparent",
    },
    {
      number: "04",
      title: "Ongoing Maintenance",
      description:
        "Regular monitoring and maintenance ensure your lawn stays healthy year-round with scheduled treatments and seasonal adjustments.",
      textColor: "text-white",
      bgColor: "bg-transparent",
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
      <section id="HOME" className="relative w-full">
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <img
          className="w-full h-[954px] object-cover"
          alt="Beautiful lawn landscape"
          src="https://ik.imagekit.io/lantz/Sabas/Screenshot%202025-08-12%20at%202.00.34%E2%80%AFPM.png"
          loading="eager"
          decoding="async"
        />

        {/* Header */}
        <header className="absolute top-0 left-0 w-full z-10">
          <Link to="/" className="absolute top-[46px] left-10 font-['Inter',Helvetica] font-bold text-white text-[26px] tracking-[0] leading-[normal] whitespace-nowrap">
            XI Landscaping
          </Link>

          <nav className="absolute top-[50px] right-10 flex space-x-[65px]">
            <a 
              href="#HOME" 
              className="font-['Inter',Helvetica] font-normal text-white text-[22px] tracking-[0] leading-[normal] hover:underline"
            >
              HOME
            </a>
            <a 
              href="#SERVICES" 
              className="font-['Inter',Helvetica] font-normal text-white text-[22px] tracking-[0] leading-[normal] hover:underline"
            >
              SERVICES
            </a>
            <Link 
              to="/Lawn-Care-Gallery" 
              className="font-['Inter',Helvetica] font-normal text-white text-[22px] tracking-[0] leading-[normal] hover:underline"
            >
              GALLERY
            </Link>
            <Link 
              to="/Lawn-Care-Contact" 
              className="font-['Inter',Helvetica] font-normal text-white text-[22px] tracking-[0] leading-[normal] hover:underline"
            >
              CONTACT
            </Link>
          </nav>
        </header>

        {/* Hero Text */}
        <div className="absolute w-full top-[273px] text-center z-10">
          <h1 className="font-semibold text-light-gray text-8xl mb-4">
            THE BEST LAWN ON THE BLOCK
          </h1>
          <h2 className="font-normal text-white text-7xl mb-8">
            PERSONALIZED LAWN MAINTENANCE
          </h2>

          <p className="font-normal text-[#d6d6d6] text-[26px] mx-auto max-w-4xl">
            Professional lawn care services in Sacramento for 20+ years.<br />
            Instead of spending the day frustrated in the garden, we'll take care of it, while you spend your day how you want.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="absolute flex items-center justify-center space-x-8 bottom-[50px] left-0 right-0 z-10">
          <a href="#contact-form">
            <Button className="h-[75px] w-[261px] bg-white hover:bg-gray-100 rounded-none">
              <span className="font-semibold text-[#202e13] text-2xl">
                Free Estimate
              </span>
            </Button>
          </a>

          <a 
            href="tel:+19164202271"
            onClick={handleCallClick}
            className="flex items-center justify-center h-[75px] w-[261px] bg-transparent border-2 border-white hover:bg-white hover:bg-opacity-20 rounded-none transition-colors"
          >
            <span className="font-semibold text-white text-2xl">
              (916) 420-2271
            </span>
          </a>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact-form" className="w-full py-16" style={{ backgroundColor: '#202e13' }}>
        <div className="container mx-auto px-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-semibold text-white text-[60px] text-center mb-12">
              GET YOUR <span className="text-[#d6d6d6]">FREE</span> ESTIMATE
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Input
                    type="text"
                    name="name"
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="h-[60px] bg-white border-none rounded-none text-[18px] placeholder:text-gray-500"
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
                    className="h-[60px] bg-white border-none rounded-none text-[18px] placeholder:text-gray-500"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Input
                    type="email"
                    name="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="h-[60px] bg-white border-none rounded-none text-[18px] placeholder:text-gray-500"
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
                    className="h-[60px] bg-white border-none rounded-none text-[18px] placeholder:text-gray-500"
                  />
                </div>
              </div>
              
              <div>
                <Textarea
                  name="message"
                  placeholder="Tell us about your lawn care needs..."
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  className="bg-white border-none rounded-none text-[18px] placeholder:text-gray-500 resize-none"
                />
              </div>
              
              <div className="text-center">
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="h-[60px] w-[250px] bg-white hover:bg-gray-100 rounded-none disabled:opacity-50"
                >
                  <span className="font-semibold text-[#202e13] text-[20px]">
                    {isSubmitting ? 'Submitting...' : 'Get Free Estimate'}
                  </span>
                </Button>
              </div>
              
              {submitStatus === 'success' && (
                <div className="text-center">
                  <p className="text-white text-[18px] font-medium">
                    Thank you! We'll contact you soon with your free estimate.
                  </p>
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="text-center">
                  <p className="text-red-300 text-[18px] font-medium">
                    Something went wrong. Please try again or call us directly.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Experience Cards and Reviews Section */}
      <section className="w-full py-16" style={{ backgroundColor: '#EEEEDE' }}>
        <div className="container mx-auto px-10">
          {/* Experience Cards */}
          <div className="grid grid-cols-3 gap-8 mb-16">
            <Card className="bg-[#EEEEDE] border-none shadow-lg p-8 text-center">
              <CardContent className="p-0">
                <div className="text-[#202e13] text-[48px] font-bold mb-4">20+</div>
                <h3 className="text-[#202e13] text-[24px] font-semibold mb-2">Years of Experience</h3>
                <p className="text-[#6e6e6e] text-[16px]">Serving Sacramento with professional lawn care</p>
              </CardContent>
            </Card>
            
            <Card className="bg-[#EEEEDE] border-none shadow-lg p-8 text-center">
              <CardContent className="p-0">
                <div className="text-[#202e13] text-[48px] font-bold mb-4">5/5</div>
                <h3 className="text-[#202e13] text-[24px] font-semibold mb-2">Star Reviews</h3>
                <p className="text-[#6e6e6e] text-[16px]">Consistently rated by satisfied customers</p>
              </CardContent>
            </Card>
            
            <Card className="bg-[#EEEEDE] border-none shadow-lg p-8 text-center">
              <CardContent className="p-0">
                <div className="text-[#202e13] text-[48px] font-bold mb-4">50+</div>
                <h3 className="text-[#202e13] text-[24px] font-semibold mb-2">Ongoing Customers</h3>
                <p className="text-[#6e6e6e] text-[16px]">Trusted by families across Sacramento</p>
              </CardContent>
            </Card>
          </div>

          {/* Customer Reviews */}
          <div className="mb-16">
            <h3 className="font-semibold text-[#202e13] text-[36px] text-center mb-12">
              WHAT OUR <span className="text-[#6e6e6e]">CUSTOMERS</span> SAY
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Mike Merri Review */}
              <Card className="bg-[#EEEEDE] border-none shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="text-yellow-500 text-xl mr-2">★★★★★</div>
                  </div>
                  <h4 className="font-semibold text-[#202e13] text-[20px] mb-3">Mike Merri</h4>
                  <div className="text-[#6e6e6e] text-[16px] leading-relaxed">
                    <p>
                      They're a great family-run business—always respectful, responsive, and easy to communicate with. Their attention to detail, quality of work, and overall tidiness are consistently excellent. I primarily use them for regular mow-and-blow service, but they've always been happy to accommodate special requests as they come up. I recommended XI to both my parents and my brother, and now they're using them too. Highly recommend!
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Elizabeth Dow Review */}
              <Card className="bg-[#EEEEDE] border-none shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="text-yellow-500 text-xl mr-2">★★★★★</div>
                  </div>
                  <h4 className="font-semibold text-[#202e13] text-[20px] mb-3">Elizabeth Dow</h4>
                  <div className="text-[#6e6e6e] text-[16px] leading-relaxed">
                    <p>
                      We've used XI for our lawn services for two years now as they were recommended to us by our neighbors. Super reliable service, easy to communicate with, and accommodative of requests. I appreciate being able to ask them to check things out, like when one of our sprinklers wasn't working properly. They are flexible, will service more in the summer and cut back in the winter when things don't grow as fast. Would recommend to anyone who needs lawn care.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Lantz Brown Review */}
              <Card className="bg-[#EEEEDE] border-none shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="text-yellow-500 text-xl mr-2">★★★★★</div>
                  </div>
                  <h4 className="font-semibold text-[#202e13] text-[20px] mb-3">Lantz Brown</h4>
                  <div className="text-[#6e6e6e] text-[16px] leading-relaxed">
                    <p>
                      I've been working with Sábás (the owners son) for a bit now and he is an awesome dude. They're extremely hard working and do more than expected, I'd highly recommend XI Landscaping.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="ABOUT US" className="w-full py-16" style={{ backgroundColor: '#EEEEDE' }}>
        <div className="container mx-auto px-10">
          <div className="flex items-center space-x-16">
            <div className="w-1/2">
              <h2 className="font-semibold text-[#202e13] text-[60px] mb-8">
                ABOUT <span className="text-[#6e6e6e]">US</span>
              </h2>
              
              <p className="font-normal text-[#6e6e6e] text-[22px] leading-relaxed mb-8">
                With over 20 years of experience in Sacramento, XI Landscaping has been transforming lawns into beautiful, 
                healthy outdoor spaces. We understand that every lawn is unique and requires personalized care to thrive.
              </p>
              
              <p className="font-normal text-[#6e6e6e] text-[22px] leading-relaxed">
                Our comprehensive lawn care services are designed to meet your specific needs and budget. Let us take care of your lawn so you can enjoy a pristine outdoor space without the hassle.
              </p>
            </div>
            
            <div className="w-1/2 relative">
              <img
                className="w-full h-[500px] object-cover rounded-lg"
                alt="Professional lawn care"
                src={aboutImage}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <a href="#contact-form">
            <Button className="mt-12 w-[250px] h-[60px] bg-[#202e13] hover:bg-[#2d3e1e] rounded-none">
              <span className="font-semibold text-white text-[22px]">
                Contact Us
              </span>
            </Button>
          </a>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="SIMPLE STEPS" className="w-full bg-[#202e13] bg-opacity-87 py-16">
        <div className="container mx-auto px-10">
          <div className="mb-12">
            <h2 className="font-semibold text-[60px] text-center">
              <span className="text-white">SIMPLE STEPS FOR </span>
              <span className="text-[#d6d6d6]">LAWN CARE</span>
              <span className="text-white"> SERVICES</span>
            </h2>
          </div>

          {/* Process Steps */}
          <div className="grid grid-cols-2 gap-x-12 gap-y-16">
            {processSteps.map((step, index) => (
              <Card key={index} className="bg-transparent border-none shadow-none">
                <CardContent className="p-0">
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <div className="w-[120px] h-[120px] border-2 border-white rounded-full flex items-center justify-center">
                        <span className="font-bold text-white text-[48px]">
                          {step.number}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 pt-4">
                      <h3 className="font-semibold text-white text-[32px] mb-4">
                        {step.title}
                      </h3>
                      <p className="font-normal text-[#d6d6d6] text-[20px] leading-relaxed">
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

      {/* Service Categories Section */}
      <section id="SERVICES" className="w-full py-16" style={{ backgroundColor: '#EEEEDE' }}>
        <div className="container mx-auto px-10">
          <div className="mb-12">
            <h2 className="font-semibold text-[#202e13] text-[60px] text-center">
              OUR <span className="text-[#6e6e6e]">LAWN CARE</span> SERVICES
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-8">
            {serviceCategories.map((category, index) => (
              <Card key={index} className="bg-white border-none shadow-lg overflow-hidden">
                <div className="relative">
                  <img
                    className="w-full h-[250px] object-cover"
                    alt={category.title}
                    src={category.image}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-[#202e13] text-[24px] mb-4">
                    {category.title}
                  </h3>
                  <p className="font-normal text-[#6e6e6e] text-[18px] leading-relaxed">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="CTA" className="relative w-full h-[400px] bg-[url(https://c.animaapp.com/mdii0hdzXe40MW/img/mountain-view-image.png)] bg-cover bg-center">
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="px-10 text-white relative z-10 h-full flex flex-col justify-center">
          <h2 className="font-semibold text-white text-[48px] mb-8">
            READY FOR A<br />
            PERFECT LAWN?
          </h2>

          <a href="#contact-form">
            <Button className="w-[180px] h-[60px] bg-white hover:bg-gray-100 rounded-none">
              <span className="font-semibold text-[#202e13] text-xl">
                Contact Us
              </span>
            </Button>
          </a>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="FAQ" className="w-full py-12" style={{ backgroundColor: '#EEEEDE' }}>
        <div className="container mx-auto px-10">
          {/* Section Title */}
          <div className="mb-8">
            <h2 className="font-semibold text-[#202e13] text-[42px] text-center">
              FREQUENTLY <span className="text-[#6e6e6e]">ASKED</span> QUESTIONS
            </h2>
          </div>

          {/* FAQ Section */}
          <div className="flex flex-col md:flex-row gap-8">
            {/* Left side - Image */}
            <div className="md:w-[400px]">
              <img
                className="w-full h-[400px] object-cover rounded-lg"
                alt="Lawn care services"
                src="https://c.animaapp.com/mdii0hdzXe40MW/img/mountain-view-image.png"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Right side - FAQ */}
            <div className="flex-1">
              <Accordion type="single" collapsible className="w-full">
                {faqData.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border-b border-[#202e13] border-opacity-20">
                    <AccordionTrigger className="text-left font-semibold text-[#202e13] text-[20px] py-6 hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="font-normal text-[#6e6e6e] text-[18px] leading-relaxed pb-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative w-full bg-ligth-gray py-12">
        <div className="container mx-auto px-4">
          <h3 className="font-['Inter',Helvetica] font-light text-[#202e13] text-[28px] lg:text-[38px] tracking-[0] leading-[normal] mb-8">
            XI Landscaping
          </h3>
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-[40px] mb-8">
            <span className="font-['Inter',Helvetica] font-semibold text-[#202e13] text-[18px] lg:text-[22px] tracking-[0] leading-[normal]">
              SITEMAP
            </span>

            <div className="flex flex-wrap gap-4 md:gap-[40px]">
              <a
                href="#HOME"
                className="font-['Inter',Helvetica] font-normal text-[#202e13] text-[16px] lg:text-[20px] tracking-[0] leading-[normal] hover:underline"
              >
                HOME
              </a>
              <a
                href="#SERVICES"
                className="font-['Inter',Helvetica] font-normal text-[#202e13] text-[16px] lg:text-[20px] tracking-[0] leading-[normal] hover:underline"
              >
                SERVICES
              </a>
              <Link
                to="/Lawn-Care-Gallery"
                className="font-['Inter',Helvetica] font-normal text-[#202e13] text-[16px] lg:text-[20px] tracking-[0] leading-[normal] hover:underline"
                onClick={() => window.scrollTo(0, 0)}
              >
                GALLERY
              </Link>
              <Link
                to="/Lawn-Care-Contact"
                className="font-['Inter',Helvetica] font-normal text-[#202e13] text-[16px] lg:text-[20px] tracking-[0] leading-[normal] hover:underline"
                onClick={() => window.scrollTo(0, 0)}
              >
                CONTACT
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};