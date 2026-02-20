import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { CheckCircle, Award, Users, Zap } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: Award,
      title: 'Quality Assured',
      description: 'ISO certified printing processes ensuring consistent excellence',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: '50+ skilled professionals dedicated to your success',
    },
    {
      icon: Zap,
      title: 'Fast Turnaround',
      description: 'Same-day and rush services available for urgent needs',
    },
  ];

  const stats = [
    { number: '29', label: 'Years in Business', suffix: '+' },
    { number: '5000', label: 'Satisfied Clients', suffix: '+' },
    { number: '50', label: 'Projects Completed', suffix: 'K+' },
    { number: '98', label: 'Customer Satisfaction', suffix: '%' },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1630487656049-6db93a53a7e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwbWVldGluZyUyMGJ1c2luZXNzJTIwb2ZmaWNlfGVufDF8fHx8MTc3MTQwMTA2OHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Our team"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-8 -right-8 bg-white rounded-xl shadow-2xl p-6 max-w-xs hidden lg:block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-2xl">Award Winner</div>
                    <div className="text-sm text-gray-600">Best Print Quality 2024</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-4">
              Fine Printer
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Your Trusted Partner in{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Print Excellence
              </span>
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Since 1995, PrintPro has been at the forefront of printing innovation, combining traditional craftsmanship with cutting-edge technology to deliver exceptional results.
            </p>
            <p className="text-gray-600 mb-8">
              Our state-of-the-art facility houses the latest printing equipment, operated by a team of passionate professionals who take pride in every project. Whether it's a small business card order or a large-scale commercial campaign, we treat each job with the same dedication to quality and precision.
            </p>

            {/* Features */}
            <div className="space-y-4 mb-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 items-start"
                  >
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{feature.title}</h4>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Values */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-bold text-lg mb-4">Our Values</h4>
              <div className="grid grid-cols-2 gap-3">
                {['Quality First', 'Customer Focus', 'Innovation', 'Sustainability'].map((value, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.number}{stat.suffix}
                </div>
                <div className="text-blue-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
