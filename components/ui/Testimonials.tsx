import React from "react";
import { motion } from "framer-motion";
import { Testimonial } from "../../types";

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role }, i) => (
                <div className="p-8 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow max-w-xs w-full" key={i}>
                  <div className="text-gray-600 text-sm leading-relaxed mb-6">"{text}"</div>
                  <div className="flex items-center gap-3">
                    <img
                      width={40}
                      height={40}
                      src={image}
                      alt={name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div className="flex flex-col">
                      <div className="font-semibold text-gray-900 text-sm">{name}</div>
                      <div className="text-xs text-gray-500">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};

const testimonialsData: Testimonial[] = [
  {
    text: "FreelanceHub made it incredibly easy to find quality projects in India. The UPI payment integration is a game changer for me.",
    image: "https://randomuser.me/api/portraits/women/1.jpg",
    name: "Priya Sharma",
    role: "Graphic Designer",
  },
  {
    text: "As a startup founder, finding verified developers quickly was my priority. The KYC verification gave me trust in the platform.",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
    name: "Rahul Verma",
    role: "Tech Entrepreneur",
  },
  {
    text: "The escrow system works flawlessly. I feel secure knowing my funds are safe until the work is delivered.",
    image: "https://randomuser.me/api/portraits/women/3.jpg",
    name: "Anjali Gupta",
    role: "Content Strategist",
  },
  {
    text: "Finally a platform that understands the Indian market. GST invoicing is automatic and saves me so much time.",
    image: "https://randomuser.me/api/portraits/men/4.jpg",
    name: "Vikram Singh",
    role: "Digital Marketing Agency",
  },
  {
    text: "Great interface and very responsive support. I landed my first major contract within a week of joining.",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
    name: "Neha Patel",
    role: "Full Stack Developer",
  },
  {
    text: "The dual profile feature lets me hire for my agency while also picking up consulting gigs. Very flexible.",
    image: "https://randomuser.me/api/portraits/men/6.jpg",
    name: "Arjun Reddy",
    role: "Consultant",
  },
];

const firstColumn = testimonialsData.slice(0, 3);
const secondColumn = testimonialsData.slice(3, 6);

export const Testimonials = () => {
  return (
    <section className="bg-gray-50 py-24 relative overflow-hidden">
      <div className="container px-4 z-10 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium text-blue-600 bg-blue-50 rounded-full">
            Client Feedback
          </div>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 text-center mb-6">
            Trusted by Indian Professionals
          </h2>
          <p className="text-center text-lg text-gray-600 max-w-2xl">
            See what freelancers and clients across India are saying about their experience with FreelanceHub.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[600px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={25} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={30} />
          <TestimonialsColumn testimonials={firstColumn} className="hidden lg:block" duration={28} />
        </div>
      </div>
    </section>
  );
};
