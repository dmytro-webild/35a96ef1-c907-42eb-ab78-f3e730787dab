"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="large"
        background="blurBottom"
        cardStyle="solid"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Cafe Sagar"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="Cafe Sagar"
      description="Experience the true taste of Mumbai with our legendary biryanis, kebabs, and authentic fusion dishes. Located in the heart of Nagpada."
      buttons={[
        {
          text: "View Menu",
          href: "#menu",
        },
        {
          text: "Get Directions",
          href: "#contact",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-empty-cafeteria_181624-29282.jpg",
          imageAlt: "Cafe Sagar interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/pilaf-with-carrots-saffron_140725-1198.jpg",
          imageAlt: "Delicious biryani",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-chicken-sauce-fork-knife-chicken-with-lemon-herbs-spices-bowls_140725-72399.jpg",
          imageAlt: "Grilled kebabs",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/homemade-tasty-noodle-bowl-blue-table_114579-90201.jpg",
          imageAlt: "Chicken Afghani",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-chicken-garlic-bottle-oil-lemon-sauce-chicken-with-herbs-lavash_140725-73682.jpg",
          imageAlt: "Mix tikka platter",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/strawberry-cream-mousse-tiramisu-with-granate-seeds-glass-wooden-table_114579-242.jpg",
          imageAlt: "Arabic pudding",
        },
      ]}
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Mutton Biryani",
          price: "₹350",
          variant: "Popular",
          imageSrc: "http://img.b2bpic.net/free-photo/top-close-up-view-cabbage-with-carrots-appetizing-carrots-cabbage-plate_140725-72220.jpg",
        },
        {
          id: "p2",
          name: "Pahadi Tikka",
          price: "₹280",
          variant: "Chef Special",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-chicken-skewers-grilled-chicken-with-seasoning-sauce_141793-4855.jpg",
        },
        {
          id: "p3",
          name: "Chicken Afghani",
          price: "₹320",
          variant: "Popular",
          imageSrc: "http://img.b2bpic.net/free-photo/top-close-up-view-cabbage-with-carrots-cabbage-with-carrots-bowl_140725-72216.jpg",
        },
        {
          id: "p4",
          name: "Arabic Pudding",
          price: "₹150",
          variant: "Dessert",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-photo-creamy-pink-cocktail-pink-plate_114579-59352.jpg",
        },
        {
          id: "p5",
          name: "Sagar Special Labsa",
          price: "₹400",
          variant: "Exclusive",
          imageSrc: "http://img.b2bpic.net/free-photo/grilled-fish-cutted-into-pieces-served-flatbread-with-sauces-sumac_140725-10551.jpg",
        },
        {
          id: "p6",
          name: "Rose Falooda",
          price: "₹120",
          variant: "Dessert",
          imageSrc: "http://img.b2bpic.net/free-photo/homemade-vanilla-custard-blue-background_123827-26984.jpg",
        },
      ]}
      title="Our Signature Dishes"
      description="From slow-cooked biryanis to our famous tandoori platters, explore the flavors that define us."
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="Taste of Tradition in Nagpada"
      buttons={[
        {
          text: "Book a Table",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          title: "Incredible value!",
          quote: "Yummy food... really good service.... dishes are awesome plus under your budget.",
          name: "Rahul Verma",
          role: "Regular Guest",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-photo-beautiful-lady-sitting-restaurant-smiling-camera_114579-92383.jpg",
        },
        {
          id: "t2",
          title: "Amazing quality",
          quote: "Food quality quantity hygienic n parking space amazing.",
          name: "Priya Sharma",
          role: "Foodie",
          imageSrc: "http://img.b2bpic.net/free-photo/stylush-successful-ambitious-attractive-young-female-marketing-specialist-sit-restaurant-modern-cafe-eat-healthy-salad-drink-coffee-smiling-delighted-business-meeting-lunch-discuss-work_197531-22203.jpg",
        },
        {
          id: "t3",
          title: "Best in Mumbai",
          quote: "The Mix tikka platter is a must-try. Everything tasted fresh and authentic.",
          name: "Vikram Singh",
          role: "Local Guide",
          imageSrc: "http://img.b2bpic.net/free-photo/waiter-serving-cup-coffee-customer_1170-634.jpg",
        },
        {
          id: "t4",
          title: "Fast service",
          quote: "Really appreciate the speed of service despite the crowd. Great experience.",
          name: "Ananya K.",
          role: "Office Worker",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-with-beer-eating-olives_23-2147680959.jpg",
        },
        {
          id: "t5",
          title: "Authentic flavors",
          quote: "The biryani here is top notch. Authentic Mumbai style, very satisfying.",
          name: "Amit Mehta",
          role: "Diner",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-with-kebab_23-2148773545.jpg",
        },
      ]}
      title="What Our Guests Say"
      description="Rated 4.3 stars by over 700 happy customers."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Visit Us"
      title="Visit Cafe Sagar Today"
      description="Corner of Junction, Nagpada, Bellasis Rd, Dalal Estate, Mumbai Central, Mumbai, Maharashtra 400008. Open until 12 AM."
      buttons={[
        {
          text: "Get Directions",
          href: "https://maps.google.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Our Menu",
              href: "#menu",
            },
            {
              label: "About Us",
              href: "#about",
            },
          ],
        },
        {
          items: [
            {
              label: "Directions",
              href: "#contact",
            },
            {
              label: "Call Us",
              href: "tel:+912200000000",
            },
          ],
        },
      ]}
      logoText="Cafe Sagar"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
