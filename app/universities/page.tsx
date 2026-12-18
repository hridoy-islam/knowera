import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { University, MapPin, Globe, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function UniversitiesPage() {
  const institutions = [
     "Anglia Ruskin University",
     "Aston University",
     "Bangor University",
     "Birmingham City University",
     "Bournemouth University",
     "Bloomsbury Institute London",
     "Coventry University",
     "De Montfort University",
     "London Metropolitan University",
     "London South Bank University",
     "Middlesex University",
     "Northumbria University",
     "Nottingham Trent University",
     "Regent College London",
     "Teesside University",
     "University College Birmingham",
     "University for the Creative Arts",
     "University of Bedfordshire",
     "University of Dundee",
     "University of East London",
     "University of Greenwich",
     "University of Hertfordshire",
     "University of Law",
     "University of Lancashire",
     "University of Portsmouth",
     "University of Sunderland (London Campus)",
   ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-knowera-blue/5 to-knowera-orange/5 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsla(var(--knowera-blue),0.1),transparent_50%)]"></div>
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-black mb-6">
            <span className="text-gray-900">Our Partner </span>
            <span className="text-gradient-knowera">Universities</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
At KnowEra, we partner with a wide range of reputable universities and
            colleges across the UK to provide students with high-quality
            education and opportunities. Our partnerships ensure that students
            have access to a variety of programs, expert faculty, and excellent
            facilities.          </p>
        </div>
      </section>

      {/* Universities Grid */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-6 md:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {institutions.map((institution, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg hover:border-[#D04418] border border-gray-200 transition-all"
              >
                <div className="flex items-start gap-3">
                  <BookOpen className="w-6 h-6 text-[#25215C] flex-shrink-0 mt-1" />
                  <p className="text-lg font-semibold text-gray-900">
                    {institution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r-knowera-reverse text-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-black mb-6">
           Explore Our Partner Institutions
          </h2>
          <p className="text-xl opacity-90 mb-8">
            Find the perfect university or college that matches your academic goals
          </p>
          <Button className="bg-white text-knowera-blue-text hover:bg-gray-100 font-bold px-8 py-4 rounded-full transition-all duration-300">
            <Link href="/book-consultation">Get More Information</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
