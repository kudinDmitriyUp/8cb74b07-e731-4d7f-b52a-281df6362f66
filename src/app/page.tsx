"use client";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import SplitAbout from '@/components/sections/about/SplitAbout';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Award, Heart, Leaf, BookOpen, ChefHat, UtensilsCrossed, Sparkles, Star, Crown, Calendar, Users, Trophy, MessageCircle, Handshake, HelpCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="medium"
      background="circleGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={[
            { name: "Menu", id: "product" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "testimonial" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Bella Vista"
          button={{
            text: "Reserve Table",
            href: "contact"
          }}
        />
      </div>
      
      <div id="hero" data-section="hero">
        <HeroSplit
          title="Authentic Italian Cuisine"
          description="Experience the finest Italian dining with fresh ingredients, traditional recipes, and warm hospitality in the heart of the city"
          tag="Est. 1987"
          tagIcon={Award}
          buttons={[
            { text: "View Menu", href: "product" },
            { text: "Reserve Table", href: "contact" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687374994-janodt53.jpg"
          imageAlt="Elegant restaurant interior"
          imagePosition="right"
        />
      </div>
      
      <div id="about" data-section="about">
        <SplitAbout
          title="Our Story"
          description="For over three decades, Bella Vista has been serving authentic Italian cuisine crafted with passion and the finest ingredients"
          tag="Tradition"
          tagIcon={Heart}
          textboxLayout="default"
          buttons={[
            { text: "Learn More", href: "about" }
          ]}
          bulletPoints={[
            {
              title: "Fresh Ingredients",
              description: "We source the finest ingredients from local farmers and authentic Italian suppliers",
              icon: Leaf
            },
            {
              title: "Traditional Recipes",
              description: "Passed down through generations, our recipes maintain authentic Italian flavors",
              icon: BookOpen
            },
            {
              title: "Expert Chefs",
              description: "Our culinary team brings decades of experience in Italian cuisine",
              icon: ChefHat
            }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687379685-m0k1u41d.jpg"
          imageAlt="Chef cooking in kitchen"
          imagePosition="right"
        />
      </div>
      
      <div id="product" data-section="product">
        <ProductCardOne
          title="Our Signature Dishes"
          description="Discover our chef's specialties and most beloved dishes"
          tag="Menu"
          tagIcon={UtensilsCrossed}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          products={[
            {
              id: "1",
              name: "Homemade Pasta Marinara",
              price: "$18",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687376068-l4cn2asa.jpg",
              imageAlt: "Fresh pasta with marinara sauce"
            },
            {
              id: "2",
              name: "Grilled Atlantic Salmon",
              price: "$26",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687376880-rebx683x.jpg",
              imageAlt: "Perfectly grilled salmon with vegetables"
            },
            {
              id: "3",
              name: "Chocolate Tiramisu",
              price: "$12",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687378158-ntu64zk3.jpg",
              imageAlt: "Rich chocolate tiramisu dessert"
            },
            {
              id: "4",
              name: "Wine Selection",
              price: "$8-45",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687378950-bmvisxkt.jpg",
              imageAlt: "Curated wine selection"
            }
          ]}
        />
      </div>
      
      <div id="pricing" data-section="pricing">
        <PricingCardOne
          title="Dining Experiences"
          description="Choose from our carefully curated dining packages"
          tag="Packages"
          tagIcon={Sparkles}
          textboxLayout="default"
          animationType="slide-up"
          plans={[
            {
              id: "casual",
              badge: "Popular",
              badgeIcon: Star,
              price: "$45",
              subtitle: "Perfect for everyday dining",
              features: [
                "Appetizer of your choice",
                "Main course selection",
                "Dessert included",
                "Complimentary bread"
              ]
            },
            {
              id: "premium",
              badge: "Chef's Choice",
              badgeIcon: Crown,
              price: "$75",
              subtitle: "Our finest dining experience",
              features: [
                "Five-course tasting menu",
                "Wine pairing included",
                "Premium ingredients",
                "Chef's special dessert"
              ]
            }
          ]}
        />
      </div>
      
      <div id="metric" data-section="metric">
        <MetricCardOne
          title="Our Achievements"
          description="Numbers that showcase our commitment to excellence"
          tag="Excellence"
          tagIcon={Trophy}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          metrics={[
            {
              id: "1",
              value: "35+",
              title: "years",
              description: "Serving authentic Italian cuisine",
              icon: Calendar
            },
            {
              id: "2",
              value: "50K+",
              title: "customers",
              description: "Happy diners served",
              icon: Users
            },
            {
              id: "3",
              value: "15",
              title: "awards",
              description: "Culinary excellence recognized",
              icon: Award
            }
          ]}
        />
      </div>
      
      <div id="testimonial" data-section="testimonial">
        <TestimonialCardOne
          title="What Our Guests Say"
          description="Hear from those who have experienced our hospitality"
          tag="Reviews"
          tagIcon={MessageCircle}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Maria Rodriguez",
              role: "Food Blogger",
              company: "Taste & Travel",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687380686-ojxnrcq7.jpg",
              imageAlt: "Maria Rodriguez dining"
            },
            {
              id: "2",
              name: "James Wilson",
              role: "Executive Chef",
              company: "Culinary Institute",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687381707-f1uat9xl.jpg",
              imageAlt: "James Wilson at restaurant"
            },
            {
              id: "3",
              name: "Sofia Chen",
              role: "Restaurant Critic",
              company: "City Magazine",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687382439-5ja3rrfw.jpg",
              imageAlt: "Sofia Chen reviewing"
            },
            {
              id: "4",
              name: "Antonio Rossi",
              role: "Local Resident",
              company: "Regular Customer",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687383121-55ss0v5s.jpg",
              imageAlt: "Antonio Rossi family dinner"
            }
          ]}
        />
      </div>
      
      <div id="socialProof" data-section="socialProof">
        <SocialProofOne
          title="Featured Partners"
          description="Proud to work with leading hospitality and food service partners"
          tag="Partners"
          tagIcon={Handshake}
          textboxLayout="default"
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687383775-cr368yj8.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687384791-l4jf2f96.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687385554-3iun80bt.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687386462-43k4tp3u.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687387238-hftb20ff.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687388658-m7mc39lr.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687389680-obr2470b.jpg"
          ]}
        />
      </div>
      
      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Everything you need to know about dining with us"
          tag="Help"
          tagIcon={HelpCircle}
          textboxLayout="default"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763687390358-pvfwqxzq.jpg"
          imageAlt="Restaurant exterior"
          mediaPosition="left"
          faqs={[
            {
              id: "1",
              title: "Do you take reservations?",
              content: "Yes, we highly recommend making reservations, especially for dinner service and weekends. You can book online or call us directly."
            },
            {
              id: "2",
              title: "Do you accommodate dietary restrictions?",
              content: "Absolutely! We offer gluten-free, vegetarian, and vegan options. Please inform us of any allergies or dietary needs when making your reservation."
            },
            {
              id: "3",
              title: "What are your hours?",
              content: "We're open Tuesday through Sunday. Lunch: 11:30 AM - 2:30 PM, Dinner: 5:30 PM - 10:00 PM. Closed Mondays for kitchen maintenance."
            },
            {
              id: "4",
              title: "Do you offer private dining?",
              content: "Yes, we have a private dining room that accommodates up to 20 guests, perfect for special celebrations and business meetings."
            }
          ]}
        />
      </div>
      
      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Reserve"
          tagIcon={Calendar}
          title="Make a Reservation"
          description="Join our mailing list to receive updates on special events, new menu items, and exclusive dining experiences."
          inputPlaceholder="Enter your email"
          buttonText="Subscribe"
          termsText="By subscribing, you agree to receive promotional emails. Unsubscribe anytime."
        />
      </div>
      
      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Bella Vista"
          columns={[
            {
              items: [
                { label: "Menu", href: "product" },
                { label: "Reservations", href: "contact" },
                { label: "Private Dining", href: "contact" }
              ]
            },
            {
              items: [
                { label: "About Us", href: "about" },
                { label: "Our Story", href: "about" },
                { label: "Meet the Chef", href: "about" }
              ]
            },
            {
              items: [
                { label: "Reviews", href: "testimonial" },
                { label: "Events", href: "contact" },
                { label: "Catering", href: "contact" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}