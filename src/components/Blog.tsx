import { motion } from 'motion/react';
import { Calendar, ArrowRight, Clock } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: 'Top 10 Printing Trends for 2026: What Businesses Need to Know',
      excerpt: 'Discover the latest printing innovations and trends that are shaping the industry this year, from sustainable materials to digital integration.',
      image: 'https://images.unsplash.com/photo-1770017863955-56a1501a3c93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduJTIwcHJpbnRpbmd8ZW58MXx8fHwxNzcxNDAxMDY4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      author: 'Priya Sharma',
      date: 'Feb 15, 2026',
      readTime: '5 min read',
      category: 'Industry Trends',
      featured: true,
    },
    {
      id: 2,
      title: 'How to Choose the Right Paper Stock for Your Print Project',
      excerpt: 'A comprehensive guide to understanding paper weights, finishes, and textures to make your printed materials stand out.',
      image: 'https://www.dropbox.com/scl/fi/tyqmqsfx8mwfvr0viti2i/HowToChooseTheRightPaperStockForYourPrintProject.jpg.jpeg?rlkey=cebggix3m7u1a7irau6fk14ic&st=1dwbdtu2&raw=1',
      author: 'Rahul Verma',
      date: 'Feb 12, 2026',
      readTime: '7 min read',
      category: 'Tips & Guides',
      featured: false,
    },
    {
      id: 3,
      title: 'The Environmental Impact of Printing: Our Commitment to Sustainability',
      excerpt: 'Learn about our eco-friendly printing practices and how we\'re reducing our carbon footprint while maintaining quality.',
      image: 'https://www.dropbox.com/scl/fi/qlnbpne88ovozcj0h661d/TheEnvironmentalImpactOfPrintingOurCommitmentToSustainability.jpg.jpeg?rlkey=5vav5clw9yz8wh8id8oir7q8z&st=eicnrdje&raw=1',
      author: 'Anjali Gupta',
      date: 'Feb 10, 2026',
      readTime: '6 min read',
      category: 'Sustainability',
      featured: false,
    },
    {
      id: 4,
      title: 'Digital vs Offset Printing: Which is Right for Your Business?',
      excerpt: 'Compare the pros and cons of digital and offset printing to determine the best option for your specific needs and budget.',
      image: 'https://www.dropbox.com/scl/fi/fka45sznlcd8c18rtxap8/Digital_VS_OffsetPrintingWhichIsRightForYourBusiness.jpg.jpeg?rlkey=y2g0ozw9840944b3u53j639hw&st=t7l9d4xw&raw=1',
      author: 'Vikram Singh',
      date: 'Feb 8, 2026',
      readTime: '8 min read',
      category: 'Technology',
      featured: false,
    },
    {
      id: 5,
      title: 'Design Tips for Creating Eye-Catching Business Cards',
      excerpt: 'Essential design principles and common mistakes to avoid when creating business cards that leave a lasting impression.',
      image: 'https://www.dropbox.com/scl/fi/suue10ufaxt9oqs8gx6dz/DesignTpsForCreatingEye-CatchingBusinessCards.jpg.jpeg?rlkey=9qfkxdefzltx8pogxs5l0x6nf&st=l7eam0z7&raw=1',
      author: 'Neha Patel',
      date: 'Feb 5, 2026',
      readTime: '5 min read',
      category: 'Design',
      featured: false,
    },
    {
      id: 6,
      title: 'Maximizing ROI with Strategic Print Marketing Campaigns',
      excerpt: 'Discover how to create effective print marketing strategies that deliver measurable results and high return on investment.',
      image: 'https://www.dropbox.com/scl/fi/6lc0gnwoqcs05ck1iibhv/MaximizingROI_WithStrategicPrintMarketingCampaigns.jpg.jpeg?rlkey=hysx83yyvpgcsbiov26273z6o&st=arhelpbs&raw=1',
      author: 'Arjun Mehta',
      date: 'Feb 1, 2026',
      readTime: '10 min read',
      category: 'Marketing',
      featured: false,
    },
  ];

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <section id="blog" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm font-medium mb-4">
            Blog & Resources
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Latest Insights & News
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stay updated with industry trends, printing tips, and expert advice from our team
          </p>
        </motion.div>

        {/* Featured Post */}
        {featuredPost && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <Card className="overflow-hidden group cursor-pointer hover:shadow-2xl transition-shadow duration-300">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative overflow-hidden h-[400px] lg:h-auto">
                  <ImageWithFallback
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full font-medium">
                      {featuredPost.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{featuredPost.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4 group-hover:text-blue-600 transition-colors">
                    {featuredPost.title}
                  </h3>
                  <p className="text-gray-600 text-lg mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        {featuredPost.author[0]}
                      </div>
                      <div>
                        <div className="font-medium">{featuredPost.author}</div>
                        <div className="text-sm text-gray-600">Author</div>
                      </div>
                    </div>
                    <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                      Read More
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Regular Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden h-full flex flex-col group cursor-pointer hover:shadow-xl transition-all duration-300">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-4 text-xs text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 flex-1 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {post.author[0]}
                      </div>
                      <span className="text-sm font-medium">{post.author}</span>
                    </div>
                    <Button variant="ghost" size="sm" className="group-hover:text-blue-600">
                      Read
                      <ArrowRight className="ml-1 w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}