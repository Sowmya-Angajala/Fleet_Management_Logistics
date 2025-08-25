import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Navigate, Link } from "react-router-dom";

const Home = () => {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState({
    fuelReduction: 0,
    onTimeDeliveries: 0,
    maintenanceSavings: 0,
    milesSaved: 0,
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [demoForm, setDemoForm] = useState({
    name: "",
    email: "",
    company: "",
    fleetSize: "",
  });

  // Redirect if user is logged in
  if (currentUser) {
    return <Navigate to="/dashboard" />;
  }

  // Animate stats counters
  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => ({
        fuelReduction: prev.fuelReduction < 23 ? prev.fuelReduction + 1 : 23,
        onTimeDeliveries:
          prev.onTimeDeliveries < 17 ? prev.onTimeDeliveries + 1 : 17,
        maintenanceSavings:
          prev.maintenanceSavings < 31 ? prev.maintenanceSavings + 1 : 31,
        milesSaved: prev.milesSaved < 12 ? prev.milesSaved + 1 : 12,
      }));
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const testimonialInterval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(testimonialInterval);
  }, []);

  // Smooth scrolling for anchor links
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false); // Close mobile menu after clicking
    }
  };

  // Handle demo form input changes
  const handleDemoInputChange = (e) => {
    const { name, value } = e.target;
    setDemoForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle demo form submission
  const handleDemoSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log("Demo request submitted:", demoForm);
    alert(
      "Thank you for your interest! We will contact you shortly to schedule a demo."
    );
    setShowDemoModal(false);
    setDemoForm({ name: "", email: "", company: "", fleetSize: "" });
  };

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: "John Smith",
      company: "Logistics Plus Inc.",
      content:
        "FleetManagerPro has reduced our fuel costs by 23% and improved our on-time delivery rate. The real-time tracking feature is a game-changer.",
      avatar: "JS",
    },
    {
      id: 2,
      name: "Sarah Johnson",
      company: "QuickDeliver Services",
      content:
        "The maintenance scheduling system has saved us countless hours and prevented breakdowns. Our vehicles have never been in better shape.",
      avatar: "SJ",
    },
    {
      id: 3,
      name: "Michael Chen",
      company: "Global Transport Solutions",
      content:
        "The reporting features give us insights we never had before. We've optimized our routes and reduced mileage by 12% on average.",
      avatar: "MC",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-200 to-white">
      {/* Navigation */}
      <nav className="bg-purple shadow-md fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <i className="fas fa-truck-moving text-purple-600 text-2xl mr-2"></i>
                <span className="text-xl font-bold text-purple-800">
                  FleetManagerPro
                </span>
              </div>
              <div className="hidden md:ml-10 md:flex md:space-x-8">
                <button
                  onClick={() => scrollToSection("features")}
                  className="text-gray-600 hover:text-purple-600 px-3 py-2 text-lg font-medium"
                >
                  Features
                </button>
                <button
                  onClick={() => scrollToSection("testimonials")}
                  className="text-gray-600 hover:text-purple-600 px-3 py-2 text-lg font-medium"
                >
                  Testimonials
                </button>
                <button
                  onClick={() => scrollToSection("pricing")}
                  className="text-gray-600 hover:text-purple-600 px-3 py-2 text-lg font-medium"
                >
                  Pricing
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-gray-600 hover:text-purple-600 px-3 py-2 text-lg font-medium"
                >
                  Contact
                </button>
              </div>
            </div>
            <div className="flex items-center">
              <Link
                to="/login"
                className="text-gray-600 hover:text-purple-600 px-3 py-2 text-lg font-medium hidden md:block"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="bg-purple-600 text-white px-4 py-2 rounded-md text-lg font-medium hover:bg-purple-700 transition-colors duration-200 animate-pulse"
              >
                Get Started
              </Link>
              <div className="md:hidden ml-4">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-purple-600 focus:outline-none"
                >
                  <i
                    className={`fas ${
                      isMenuOpen ? "fa-times" : "fa-bars"
                    } text-xl`}
                  ></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button
                onClick={() => scrollToSection("features")}
                className="block w-full text-left text-gray-600 hover:text-purple-600 px-3 py-2 text-base font-medium"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="block w-full text-left text-gray-600 hover:text-purple-600 px-3 py-2 text-base font-medium"
              >
                Testimonials
              </button>
              <button
                onClick={() => scrollToSection("pricing")}
                className="block w-full text-left text-gray-600 hover:text-purple-600 px-3 py-2 text-base font-medium"
              >
                Pricing
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left text-gray-600 hover:text-purple-600 px-3 py-2 text-base font-medium"
              >
                Contact
              </button>
              <div className="border-t border-gray-200 pt-4">
                <Link
                  to="/login"
                  className="block text-gray-600 hover:text-purple-600 px-3 py-2 text-base font-medium"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="block mt-2 bg-purple-900 text-white px-4 py-2 rounded-md text-base font-medium text-center"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="pt-24 pb-16 md:pt-32 md:pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-100 to-indigo-50">
        <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between">
          {/* Text Content */}
          <div className="text-center md:text-left md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-extrabold text-purple-900 tracking-tight">
              Revolutionize Your Fleet Management
            </h1>
            <p className="mt-4 max-w-3xl text-xl text-gray-600">
              Track vehicles in real-time, optimize routes, reduce costs, and
              improve safety with our comprehensive fleet management solution.
            </p>
            <div className="mt-10 flex justify-center md:justify-start flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/register"
                className="px-8 py-3 bg-purple-600 text-white rounded-md hover:bg-purple-700 animate-pulse"
              >
                Get Started Free
              </Link>
              <button
                onClick={() => setShowDemoModal(true)}
                className="px-8 py-3 border border-purple-600 text-purple-600 rounded-md hover:bg-gray-50"
              >
                Live Demo
              </button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="md:w-1/2 mb-8 md:mb-0 flex justify-center">
            <img
              src="https://tse3.mm.bing.net/th/id/OIP.IwFdUsPkmJmJcDIGa_o5TgHaE7?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Fleet Management Illustration"
              className="w-full max-w-md rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>

      <div className="pt-24 pb-16 md:pt-32 md:pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-100 to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-purple-900 tracking-tight">
              Revolutionize Your Fleet Management
            </h1>
            <p className="mt-4 max-w-3xl mx-auto text-xl text-gray-600">
              Track vehicles in real-time, optimize routes, reduce costs, and
              improve safety with our comprehensive fleet management solution.
            </p>
            <div className="mt-10 flex justify-center flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="rounded-md shadow">
                <Link
                  to="/register"
                  className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 md:py-4 md:text-lg md:px-10 animate-pulse"
                >
                  Get Started Free
                </Link>
              </div>
              <div className="rounded-md shadow">
                <button
                  onClick={() => setShowDemoModal(true)}
                  className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-purple-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                >
                  Live Demo
                </button>
              </div>
            </div>
            <p className="mt-3 text-sm text-gray-500">
              No credit card required. Free trial for 14 days.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-1 bg-peah">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-purple-600 font-semibold tracking-wide uppercase">
              Trusted by Industry Leaders
            </h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-purple-900 sm:text-4xl">
              Why Businesses Choose FleetManagerPro
            </p>
          </div>

          <div className="mt-10">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-purple-100 text-purple-600 mx-auto">
                  <i className="fas fa-percentage text-xl"></i>
                </div>
                <h3 className="mt-4 text-3xl font-bold text-gray-900">
                  {stats.fuelReduction}%
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  Average Fuel Cost Reduction
                </p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-purple-100 text-purple-600 mx-auto">
                  <i className="fas fa-clock text-xl"></i>
                </div>
                <h3 className="mt-4 text-3xl font-bold text-gray-900">
                  {stats.onTimeDeliveries}%
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  Improved On-Time Deliveries
                </p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-purple-100 text-purple-600 mx-auto">
                  <i className="fas fa-tools text-xl"></i>
                </div>
                <h3 className="mt-4 text-3xl font-bold text-gray-900">
                  {stats.maintenanceSavings}%
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  Maintenance Cost Savings
                </p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-purple-100 text-purple-600 mx-auto">
                  <i className="fas fa-road text-xl"></i>
                </div>
                <h3 className="mt-4 text-3xl font-bold text-gray-900">
                  {stats.milesSaved}
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  Average Miles Saved per Route
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white rounded-xl shadow-md p-6 text-center">
          <h3 className="text-xl font-bold text-purple-900">
            Real-time Tracking
          </h3>
          <p className="mt-2 text-gray-600">
            Monitor your fleet in real-time from anywhere with FleetManagerPro.
            Get instant updates on vehicle locations, track routes, and stay
            informed about delays or deviations. Improve delivery efficiency,
            enhance driver accountability, and make quick, data-driven decisions
            to keep your operations running smoothly.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 text-center">
          <h3 className="text-xl font-bold text-purple-900">
            Maintenance Scheduling
          </h3>
          <p className="mt-2 text-gray-600">
            Stay ahead of vehicle issues with automated maintenance scheduling.
            FleetManagerPro sends timely reminders for inspections, oil changes,
            and repairs, helping prevent breakdowns, reduce downtime, and extend
            the life of your fleet.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 text-center">
          <h3 className="text-xl font-bold text-purple-900">
            Reporting & Analytics
          </h3>
          <p className="mt-2 text-gray-600">
            FleetManagerPro provides detailed reports and analytics to help you
            monitor fleet performance, track key metrics, and optimize routes.
            Gain actionable insights into fuel usage, driver efficiency, and
            operational costs, enabling smarter decisions and improved overall
            efficiency..
          </p>
        </div>
      </div>

      <div
        id="features"
        className="py-16 bg-gradient-to-b from-peah to-purple-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base text-purple-600 font-semibold tracking-wide uppercase">
              Features
            </h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-purple-900 sm:text-4xl">
              Everything You Need for Fleet Management
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
              Our comprehensive platform helps you manage all aspects of your
              fleet operations.
            </p>
          </div>

          <div className="mt-16">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"></div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div id="testimonials" className="py-16 bg-peah">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base text-purple-600 font-semibold tracking-wide uppercase">
              Testimonials
            </h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-purple-900 sm:text-4xl">
              What Our Customers Say
            </p>
          </div>

          <div className="mt-12">
            <div className="bg-purple-50 rounded-xl p-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="flex justify-center mb-6">
                  {testimonials.map((testimonial, index) => (
                    <button
                      key={testimonial.id}
                      onClick={() => setActiveTestimonial(index)}
                      className={`w-3 h-3 rounded-full mx-1 ${
                        index === activeTestimonial
                          ? "bg-purple-600"
                          : "bg-purple-300"
                      }`}
                      aria-label={`View testimonial ${index + 1}`}
                    />
                  ))}
                </div>

                <div className="relative h-48">
                  {testimonials.map((testimonial, index) => (
                    <div
                      key={testimonial.id}
                      className={`absolute top-0 left-0 w-full transition-opacity duration-500 ${
                        index === activeTestimonial
                          ? "opacity-100"
                          : "opacity-0"
                      }`}
                    >
                      <p className="text-lg italic text-gray-700">
                        "{testimonial.content}"
                      </p>
                      <div className="mt-6">
                        <div className="flex items-center justify-center">
                          <div className="flex-shrink-0">
                            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                              <span className="text-purple-600 font-semibold">
                                {testimonial.avatar}
                              </span>
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="font-medium text-gray-900">
                              {testimonial.name}
                            </div>
                            <div className="text-purple-600">
                              {testimonial.company}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div id="pricing" className="py-16 bg-peah0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base text-purple-600 font-semibold tracking-wide uppercase">
              Pricing
            </h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-purple-900 sm:text-4xl">
              Simple, Transparent Pricing
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
              Choose the plan that works best for your fleet size and needs.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Pricing plans would go here */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden text-center">
              <div className="p-6 bg-purple-100">
                <h3 className="text-2xl font-bold text-gray-900">Starter</h3>
                <div className="mt-4 flex items-baseline justify-center">
                  <span className="text-5xl font-extrabold text-gray-900">
                    $49
                  </span>
                  <span className="ml-1 text-xl font-medium text-gray-500">
                    /month
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-500">Up to 5 vehicles</p>
              </div>
              <div className="p-6">
                <ul className="space-y-4">
                  <li className="text-gray-600">Real-time Tracking</li>
                  <li className="text-gray-600">Basic Reporting</li>
                  <li className="text-gray-600">Email Support</li>
                </ul>
                <div className="mt-6">
                  <Link
                    to="/register"
                    className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-purple-600 hover:bg-purple-700"
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            </div>

            {/* Add more pricing plans as needed */}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      {/* CTA Section */}
      <div
        className="bg-purple-900 w-full h-[150px] bg-cover bg-center"
        style={{ backgroundImage: "" }}
      >
        {/* Existing CTA content */}

        <div className="bg-purple-900 w-full h-[150px]">
          {" "}
          {/* reduced height */}
          <div className="max-w-4xl mx-auto py-6 px-4 lg:py-8 lg:px-6 lg:flex lg:items-center lg:justify-between h-full">
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {" "}
              {/* smaller text */}
              <span className="block">Ready to optimize your fleet?</span>
              <span className="block text-purple-200">
                Start your free trial today.
              </span>
            </h2>
            <div className="mt-4 flex lg:mt-0 lg:flex-shrink-0">
              <div className="inline-flex rounded-md shadow">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-purple-600 bg-white hover:bg-purple-50 animate-pulse"
                >
                  Get started
                </Link>
              </div>
              <div className="ml-2 inline-flex rounded-md shadow">
                <button
                  onClick={() => setShowDemoModal(true)}
                  className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-purple-800 hover:bg-purple-900"
                >
                  Live demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer id="contact" className="bg-white">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
          <div className="xl:grid xl:grid-cols-4 xl:gap-8">
            {/* Brand Info */}
            <div className="xl:col-span-1">
              <div className="flex items-center">
                <i className="fas fa-truck-moving text-purple-600 text-2xl mr-2"></i>
                <span className="text-xl font-bold text-purple-800">
                  FleetManagerPro
                </span>
              </div>
              <p className="mt-4 text-gray-500 text-base">
                The complete fleet management solution for logistics and
                transportation businesses. Optimize routes, track vehicles, and
                save costs.
              </p>
            </div>

            {/* Quick Links */}
            <div className="mt-12 xl:mt-0">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <button
                    onClick={() => scrollToSection("features")}
                    className="text-gray-600 hover:text-purple-600 text-sm"
                  >
                    Features
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("testimonials")}
                    className="text-gray-600 hover:text-purple-600 text-sm"
                  >
                    Testimonials
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("pricing")}
                    className="text-gray-600 hover:text-purple-600 text-sm"
                  >
                    Pricing
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("contact")}
                    className="text-gray-600 hover:text-purple-600 text-sm"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div className="mt-12 xl:mt-0">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                Resources
              </h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-purple-600 text-sm"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-purple-600 text-sm"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-purple-600 text-sm"
                  >
                    Guides & Tutorials
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-purple-600 text-sm"
                  >
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Media & Contact */}
            <div className="mt-12 xl:mt-0">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                Connect With Us
              </h3>
              <ul className="mt-4 flex space-x-4">
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-purple-600 text-lg"
                  >
                    <i className="fab fa-facebook-f"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-purple-600 text-lg"
                  >
                    <i className="fab fa-twitter"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-purple-600 text-lg"
                  >
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-purple-600 text-lg"
                  >
                    <i className="fab fa-instagram"></i>
                  </a>
                </li>
              </ul>
              <p className="mt-4 text-gray-500 text-sm">
                Email:{" "}
                <a
                  href="mailto:support@fleetmanagerpro.com"
                  className="hover:text-purple-600"
                >
                  support@fleetmanagerpro.com
                </a>
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Phone:{" "}
                <a href="tel:+1234567890" className="hover:text-purple-600">
                  +1 (234) 567-890
                </a>
              </p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 border-t border-gray-200 pt-8">
            <p className="text-base text-gray-500 text-center">
              &copy; 2025 FleetManagerPro. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Demo Request Modal */}
      {showDemoModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center">
          <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-xl font-semibold text-gray-900">
                Request a Live Demo
              </h3>
              <button
                onClick={() => setShowDemoModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            <form onSubmit={handleDemoSubmit} className="p-6">
              <div className="mb-4">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={demoForm.name}
                  onChange={handleDemoInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Your name"
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={demoForm.email}
                  onChange={handleDemoInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="your.email@example.com"
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="company"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Company Name
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={demoForm.company}
                  onChange={handleDemoInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Your company name"
                />
              </div>
              <div className="mb-6">
                <label
                  htmlFor="fleetSize"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Fleet Size
                </label>
                <select
                  id="fleetSize"
                  name="fleetSize"
                  value={demoForm.fleetSize}
                  onChange={handleDemoInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select fleet size</option>
                  <option value="1-5">1-5 vehicles</option>
                  <option value="6-20">6-20 vehicles</option>
                  <option value="21-50">21-50 vehicles</option>
                  <option value="51+">51+ vehicles</option>
                </select>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowDemoModal(false)}
                  className="mr-3 px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-md hover:bg-purple-700"
                >
                  Request Demo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
