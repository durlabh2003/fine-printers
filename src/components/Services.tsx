import { motion } from 'motion/react';
import { Printer, BookOpen, Package, Image as ImageIcon, FileText, Palette } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

export function Services() {
  const services = [
    {
      icon: Printer,
      title: 'Digital Printing',
      description: 'High-quality digital printing for short runs and quick turnarounds. Perfect for personalized materials.',
      features: ['Fast turnaround', 'Variable data', 'Cost-effective'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: BookOpen,
      title: 'Offset Printing',
      description: 'Traditional offset printing for large volume projects. Excellent color accuracy and consistency.',
      features: ['Large volumes', 'Premium quality', 'Color matching'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Package,
      title: 'Packaging Solutions',
      description: 'Custom packaging design and printing. From boxes to labels, we make your products stand out.',
      features: ['Custom designs', 'All sizes', 'Eco-friendly options'],
      color: 'from-green-500 to-teal-500',
    },
    {
      icon: ImageIcon,
      title: 'Large Format',
      description: 'Banners, posters, and signage in any size. Indoor and outdoor options available.',
      features: ['Any size', 'Weather resistant', 'Vibrant colors'],
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: FileText,
      title: 'Business Stationery',
      description: 'Professional business cards, letterheads, envelopes, and more to establish your brand.',
      features: ['Premium paper', 'Special finishes', 'Quick delivery'],
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Palette,
      title: 'Design Services',
      description: 'Professional graphic design services to bring your vision to life before printing.',
      features: ['Expert designers', 'Unlimited revisions', 'Print-ready files'],
      color: 'from-pink-500 to-rose-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-4">
            Our Services
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Complete Printing Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From concept to delivery, we provide comprehensive printing services tailored to your needs
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className="p-6 h-full hover:shadow-xl transition-shadow duration-300 border-t-4 border-transparent hover:border-blue-500 group">
                  <div className="mb-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    Learn More
                  </Button>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-gray-600 mb-6">
            Can't find what you're looking for? We offer custom solutions too!
          </p>
          <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600">
            Request Custom Quote
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
