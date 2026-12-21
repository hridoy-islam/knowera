import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { courseSections, coursesTitle } from "./courses";

export default function UniversitiesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-knowera-blue/5 to-knowera-orange/5 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsla(var(--knowera-blue),0.1),transparent_50%)]"></div>
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-black mb-6">
            <span className="text-gradient-knowera">Our Courses </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
            At KnowEra, we offer a diverse range of courses designed to help
            students achieve their academic and career aspirations. Whether
            you're looking to develop new skills, pursue higher education, or
            advance your professional journey, our carefully selected courses
            provide valuable learning opportunities. Explore a variety of
            subjects, discover the right pathway for your future, and take the
            next step towards achieving your goals with KnowEra.{" "}
          </p>
        </div>
      </section>

      {/* Courses List */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto ">
          <h2 className="text-3xl md:text-4xl font-black text-center text-gray-900 mb-12">
            {coursesTitle}
          </h2>

          <div className="space-y-12">
            {courseSections.map((section) => (
              <div key={section.title}>
                <h2 className="text-2xl font-bold text-[#25215C] mb-5">
                  {section.title}
                </h2>
                <Accordion type="single" collapsible className="space-y-3">
                  {section.courses.map((course) => (
                    <AccordionItem
                      key={course.title}
                      value={course.title}
                      className="bg-white rounded-xl border border-gray-200 px-5 data-[state=open]:border-[#D04418]"
                    >
                      <AccordionTrigger className="gap-4 text-lg font-semibold text-gray-900 hover:no-underline">
                        {course.title}
                      </AccordionTrigger>
                      <AccordionContent className="space-y-4 text-base leading-relaxed text-gray-700">
                        <div>
                          <h4 className="font-bold text-gray-900 mb-1">
                            About this Programme
                          </h4>
                          <p>{course.about}</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 mb-1">
                            Why Study this Programme?
                          </h4>
                          <p>{course.why}</p>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r-knowera-reverse text-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-black mb-6">
            Need Help Choosing a Course?
          </h2>
          <p className="text-xl opacity-90 mb-8">
            Our expert advisors can help you find the perfect program that
            aligns with your career goals.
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
