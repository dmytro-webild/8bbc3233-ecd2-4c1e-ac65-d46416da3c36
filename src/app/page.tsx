"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import SplitAbout from '@/components/sections/about/SplitAbout';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import { TrendingDown, Heart, CheckCircle, Users, Sparkles } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="mediumSmall"
      sizing="largeSizeMediumTitles"
      background="circleGradient"
      cardStyle="subtle-shadow"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="layered"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Trendy Binz"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Why Shop", id: "about" },
            { name: "Products", id: "products" },
            { name: "Visit Us", id: "location" },
            { name: "FAQ", id: "faq" }
          ]}
          button={{ text: "Call Now", href: "tel:+16476856104" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Trendy Finds at Unbeatable Prices"
          description="Your go-to liquidation store in Oshawa for overstock treasures, home essentials, and everyday deals at 40-70% off retail. New inventory arriving weekly!"
          background={{ variant: "glowing-orb" }}
          kpis={[
            { value: "40-70%", label: "Off Retail Prices" },
            { value: "Weekly", label: "New Inventory" },
            { value: "5★", label: "Yelp Rated" }
          ]}
          enableKpiAnimation={true}
          tag="Oshawa's Liquidation Destination"
          imageSrc="http://img.b2bpic.net/free-photo/portrait-woman-with-mask-shopping_23-2148630846.jpg"
          imageAlt="Trendy Binz store interior with organized aisles and variety of products"
          mediaAnimation="slide-up"
          buttons={[
            { text: "Visit Us Today", href: "https://maps.app.goo.gl/R8iu9boHH5VSGFxY8" },
            { text: "Call Now: +1 (647) 685-6104", href: "tel:+16476856104" }
          ]}
          buttonAnimation="blur-reveal"
          imagePosition="right"
        />
      </div>

      <div id="value-proposition" data-section="value-proposition">
        <SplitAbout
          title="3 Reasons to Shop Trendy Binz"
          description="Discover why Oshawa residents choose us for their liquidation and overstock shopping needs."
          textboxLayout="default"
          useInvertedBackground={false}
          bulletPoints={[
            {
              title: "Massive Savings",              description: "Overstock and liquidation items at 40-70% below retail. New shipments arrive weekly to keep the deals fresh.",              icon: TrendingDown
            },
            {
              title: "Local & Friendly",              description: "Oshawa's trusted liquidation destination. Owner-operated with personalized service and genuine care for our community.",              icon: Heart
            },
            {
              title: "Ever-Changing Selection",              description: "Home goods, decor, essentials, and surprises. Every visit is a new treasure hunt—you never know what amazing finds await!",              icon: CheckCircle
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/elegant-women-with-shopping-bags-city_1157-26762.jpg"
          imageAlt="Trendy Binz storefront showing friendly, welcoming retail space"
          mediaAnimation="slide-up"
          imagePosition="right"
          tag="Why Choose Us"
          tagAnimation="blur-reveal"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Why Shop at Trendy Binz?"
          description="Trendy Binz is Oshawa's premier overstock and liquidation store, offering incredible deals on quality merchandise. We source overstock from major retailers and pass the savings directly to you. Our mission is simple: provide our community with access to brand-name products at a fraction of the cost.\n\nWhether you're furnishing your home, looking for everyday essentials, or love the thrill of finding hidden gems, Trendy Binz delivers value you won't find anywhere else in Durham Region."
          textboxLayout="default"
          useInvertedBackground={true}
          bulletPoints={[
            {
              title: "Quality Guaranteed",              description: "All merchandise is new and unused, sourced directly from retail overstock and closeouts.",              icon: CheckCircle
            },
            {
              title: "Community Trusted",              description: "Owner-operated business committed to serving Oshawa with integrity and excellent customer service.",              icon: Users
            },
            {
              title: "Expert Curation",              description: "Every product is carefully selected to ensure value, quality, and variety for every budget.",              icon: CheckCircle
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-vector/sale-labels-with-flat-design_23-2147819411.jpg"
          imageAlt="Savings and deals representation"
          mediaAnimation="slide-up"
          imagePosition="left"
          tag="Our Story"
          tagAnimation="blur-reveal"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="What You'll Find In-Store"
          description="Our inventory changes weekly with new arrivals across multiple categories. Follow us on social media for the latest deals and exclusive finds!"
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Weekly Updates"
          tagIcon={Sparkles}
          tagAnimation="blur-reveal"
          products={[
            {
              id: "1",              name: "Home & Living",              price: "40-70% Off",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-zero-waste-food-containers_23-2149316620.jpg",              imageAlt: "Home decor, kitchenware, bedding, and storage items"
            },
            {
              id: "2",              name: "Furniture",              price: "40-70% Off",              imageSrc: "http://img.b2bpic.net/free-photo/light-room-furniture-luxury-retro_1203-4673.jpg",              imageAlt: "Chairs, tables, shelving units, and more"
            },
            {
              id: "3",              name: "Health & Beauty",              price: "40-70% Off",              imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-natural-self-care-products-composition_23-2148990016.jpg",              imageAlt: "Skincare, personal care, and health items"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          buttons={[
            { text: "Follow for New Arrivals", href: "https://www.tiktok.com/@trendybinzoshawa" }
          ]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="Visited Trendy Binz grand opening and found amazing stuff. The owner is so friendly and helpful, and the store is well organized. This is my new favorite place to shop in Oshawa!"
          rating={5}
          author="Happy Customer"
          avatars={[
            { src: "http://img.b2bpic.net/free-photo/smiling-man-sitting-cafe-table-gesturing_1262-1141.jpg", alt: "Customer 1" },
            { src: "http://img.b2bpic.net/free-photo/close-up-woman-carrying-shopping-bags_1098-1106.jpg", alt: "Customer 2" },
            { src: "http://img.b2bpic.net/free-photo/woman-is-working-modern-workspace_344912-157.jpg", alt: "Customer 3" },
            { src: "http://img.b2bpic.net/free-photo/smiling-woman-holding-bags-showing-thumb-up_1262-5695.jpg", alt: "Customer 4" }
          ]}
          ratingAnimation="blur-reveal"
          avatarsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="location" data-section="location">
        <ContactSplitForm
          title="Visit Trendy Binz Today"
          description="6-1050 Simcoe St N, Oshawa, ON L1G 4W5\n\nOpen Daily: 7am - 10pm\n\nWe're conveniently located in Oshawa and ready to help you find amazing deals on everything from home goods to furniture!"
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "Your Email", required: true }
          ]}
          textarea={{ name: "message", placeholder: "Questions or Special Requests?", rows: 4, required: false }}
          useInvertedBackground={true}
          imageSrc="http://img.b2bpic.net/free-vector/coloured-business-card-design_1043-322.jpg"
          imageAlt="Trendy Binz location on map"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Get Directions"
          onSubmit={() => {
            window.open('https://maps.app.goo.gl/R8iu9boHH5VSGFxY8', '_blank');
          }}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          faqs={[
            {
              id: "1",              title: "What is a liquidation store?",              content: "We purchase overstock, closeout, and excess inventory from major retailers and sell it at deeply discounted prices—typically 40-70% off retail prices. This allows us to pass incredible savings directly to our customers!"
            },
            {
              id: "2",              title: "Is everything new?",              content: "Yes! All our merchandise is new and unused, sourced directly from retail overstock. We never sell damaged or used goods—only quality items that didn't sell at regular retail stores."
            },
            {
              id: "3",              title: "How often do you get new inventory?",              content: "New shipments arrive weekly! We're constantly updating our selection, so there's always something new to discover. Follow us on TikTok (@trendybinzoshawa) to see the latest arrivals before you visit."
            },
            {
              id: "4",              title: "Do you offer delivery?",              content: "Currently, we offer in-store pickup only. We recommend bringing a vehicle for larger items like furniture. Our team is happy to help load your purchases!"
            },
            {
              id: "5",              title: "What are your store hours?",              content: "We're open 7am - 10pm every day of the week (Monday through Sunday), so you can shop at a time that works best for you!"
            }
          ]}
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about shopping at Trendy Binz liquidation store."
          textPosition="left"
          useInvertedBackground={false}
          animationType="smooth"
          faqsAnimation="blur-reveal"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Navigation",              items: [
                { label: "Home", href: "#hero" },
                { label: "Why Shop", href: "#about" },
                { label: "Products", href: "#products" },
                { label: "Visit Us", href: "#location" }
              ]
            },
            {
              title: "Contact",              items: [
                { label: "📍 6-1050 Simcoe St N", href: "https://maps.app.goo.gl/R8iu9boHH5VSGFxY8" },
                { label: "☎️ +1 (647) 685-6104", href: "tel:+16476856104" },
                { label: "TikTok @trendybinzoshawa", href: "https://www.tiktok.com/@trendybinzoshawa" }
              ]
            },
            {
              title: "Hours",              items: [
                { label: "Monday - Sunday", href: "#" },
                { label: "7am - 10pm", href: "#" }
              ]
            }
          ]}
          bottomLeftText="© 2024 Trendy Binz. All rights reserved."
          bottomRightText="Oshawa's Premier Liquidation Store"
        />
      </div>
    </ThemeProvider>
  );
}
