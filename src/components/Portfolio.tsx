import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card } from './ui/card';

export function Portfolio() {
  const categories = [
    {
      id: 'all',
      label: 'All Projects',
    },
    {
      id: 'branding',
      label: 'Branding',
    },
    {
      id: 'packaging',
      label: 'Packaging',
    },
    {
      id: 'marketing',
      label: 'Marketing',
    },
  ];

  const projects = [
    {
      id: 1,
      title: 'Corporate Branding Kit',
      category: 'branding',
      image: 'https://www.dropbox.com/scl/fi/ld9ajsnbd0u5uyzi4hxpx/coorporateBrandingKit.jpeg?rlkey=dbnlsj4q3jsrvvwpded63xgpy&st=7dy0krdl&raw=1',
      description: 'Complete brand identity with business cards and stationery',
    },
    {
      id: 2,
      title: 'Product Packaging',
      category: 'packaging',
      image: 'https://www.dropbox.com/scl/fi/0j3z6fn57w7uh0lrju1af/productPackaging.webp?rlkey=17bmgv0tqqj4wdm8x6uttpf1g&st=7xenj1a9&raw=1',
      description: 'Custom packaging design for retail products',
    },
    {
      id: 3,
      title: 'Marketing Brochures',
      category: 'marketing',
      image: 'https://www.dropbox.com/scl/fi/2jz7qmvooh4ag491eysqd/marketingBrochure.jpeg?rlkey=fsv4dm1f793oydz476pgj88fb&st=6b0xzj92&raw=1',
      description: 'High-impact brochures for product launches',
    },
    {
      id: 4,
      title: 'Business Stationery',
      category: 'branding',
      image: 'https://www.dropbox.com/scl/fi/awsk8zmxqqrkfiemur6mu/businessStationery.webp?rlkey=08zi8jn42ehuf81ayyml6m2c8&st=8kblmrjb&raw=1',
      description: 'Professional letterheads and envelopes',
    },
    {
      id: 5,
      title: 'Custom Boxes',
      category: 'packaging',
      image: 'https://www.dropbox.com/scl/fi/4fy3xp8np294isv2z1thv/customBoxes.webp?rlkey=mu6ab41wxkka1srx766v2gxvn&st=f0xnv1iu&raw=1',
      description: 'Die-cut boxes with premium finishing',
    },
    {
      id: 6,
      title: 'Event Posters',
      category: 'marketing',
      image: 'https://www.dropbox.com/scl/fi/8ky2p8nb84sy5fixq5p4l/eventPosters.png?rlkey=wgby577rq0a3q3sq1s4k3vue0&st=45tt41qi&raw=1',
      description: 'Large format posters for promotional events',
    },
  ];

  const filterProjects = (category: string) => {
    if (category === 'all') return projects;
    return projects.filter(p => p.category === category);
  };

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-purple-100 text-purple-600 rounded-full text-sm font-medium mb-4">
            Our Work
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Portfolio Showcase
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our recent projects and see the quality we deliver to clients across various industries
          </p>
        </motion.div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-12">
            {categories.map((category) => (
              <TabsTrigger key={category.id} value={category.id}>
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id}>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filterProjects(category.id).map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="overflow-hidden group cursor-pointer">
                      <div className="relative overflow-hidden">
                        <ImageWithFallback
                          src={project.image}
                          alt={project.title}
                          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                          <div className="p-6 text-white">
                            <div className="text-sm uppercase tracking-wider mb-1 text-blue-300">
                              {project.category}
                            </div>
                            <h3 className="text-xl font-bold">{project.title}</h3>
                          </div>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="font-bold text-lg mb-2">{project.title}</h3>
                        <p className="text-gray-600 text-sm">{project.description}</p>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}