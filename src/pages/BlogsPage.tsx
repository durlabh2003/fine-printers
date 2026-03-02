import { motion } from 'motion/react';
import { Calendar, ArrowRight, Clock, ChevronLeft } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { blogPosts } from '../data/blogs';
import { useNavigate } from 'react-router';
import { useEffect } from 'react';

export function BlogsPage() {
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-24 pb-20 bg-gradient-to-b from-gray-50 to-white min-h-screen">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-8"
                >
                    <Button
                        variant="ghost"
                        onClick={() => navigate('/')}
                        className="group text-gray-600 hover:text-blue-600 pl-0"
                    >
                        <ChevronLeft className="mr-2 w-5 h-5 transition-transform group-hover:-translate-x-1" />
                        Back to Home
                    </Button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-4">
                        Our Blog
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        Insights, Trends & Expert Advice
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Deep dives into the world of printing, design, and marketing to help your business grow.
                    </p>
                </motion.div>

                {/* Categories Bar */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {['All', 'Industry Trends', 'Tips & Guides', 'Sustainability', 'Technology', 'Design', 'Marketing', 'Branding', 'Packaging'].map((category) => (
                        <Button
                            key={category}
                            variant="outline"
                            className="rounded-full hover:border-blue-600 hover:text-blue-600 transition-colors"
                        >
                            {category}
                        </Button>
                    ))}
                </div>

                {/* Regular Posts Grid - 3 per row */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {blogPosts.map((post, index) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: (index % 6) * 0.1 }}
                        >
                            <Card className="overflow-hidden h-full flex flex-col group cursor-pointer hover:shadow-2xl transition-all duration-500 border-none bg-white/50 backdrop-blur-sm">
                                <div className="relative overflow-hidden aspect-[16/10]">
                                    <ImageWithFallback
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-white/90 backdrop-blur-sm text-blue-600 px-4 py-1.5 rounded-full text-xs font-bold shadow-sm">
                                            {post.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-8 flex flex-col flex-1">
                                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                                        <div className="flex items-center gap-1.5">
                                            <Calendar className="w-4 h-4 text-blue-500" />
                                            <span>{post.date}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Clock className="w-4 h-4 text-purple-500" />
                                            <span>{post.readTime}</span>
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
                                        {post.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6 flex-1 line-clamp-3 leading-relaxed">
                                        {post.excerpt}
                                    </p>
                                    <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-md">
                                                {post.author[0]}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-gray-900">{post.author}</span>
                                                <span className="text-xs text-gray-500">Expert Contributor</span>
                                            </div>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            className="text-blue-600 font-bold hover:bg-blue-50 group/btn"
                                        >
                                            Read Article
                                            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Call to Action at Bottom */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-24 p-12 bg-gradient-to-br from-blue-600 to-purple-700 rounded-3xl text-center text-white relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-900/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">
                        Have a project in mind?
                    </h2>
                    <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto relative z-10">
                        Our experts are ready to turn your vision into high-quality Reality. Let's create something amazing together.
                    </p>
                    <Button
                        size="lg"
                        className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-10 rounded-full relative z-10 font-bold shadow-xl transition-all hover:scale-105"
                        onClick={() => navigate('/#contact')}
                    >
                        Get a Custom Quote
                    </Button>
                </motion.div>
            </div>
        </div>
    );
}
