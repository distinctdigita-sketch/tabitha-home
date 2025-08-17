import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'Empowering Girls Through Technology: A Year of Progress',
      excerpt: 'Reflecting on the incredible achievements of our Girls Tech Initiative and the young women who are changing their communities.',
      author: 'Febisola Okonkwo',
      date: '2024-03-15',
      category: 'Programs',
      image: 'https://images.pexels.com/photos/8923183/pexels-photo-8923183.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'The Power of Community: Building Stronger Support Networks',
      excerpt: 'How community engagement and local partnerships are creating sustainable change for vulnerable children.',
      author: 'Dr. Adaora Nkem',
      date: '2024-03-10',
      category: 'Community',
      image: 'https://images.pexels.com/photos/8535230/pexels-photo-8535230.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '4 min read'
    },
    {
      id: 3,
      title: 'Healthcare Milestones: Improving Child Wellness Across Nigeria',
      excerpt: 'Our recent healthcare initiatives have reached new milestones in providing essential medical care to children.',
      author: 'Emmanuel Okafor',
      date: '2024-03-05',
      category: 'Healthcare',
      image: 'https://images.pexels.com/photos/8923182/pexels-photo-8923182.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '6 min read'
    },
    {
      id: 4,
      title: 'Education Success Stories: From Struggling Students to Top Performers',
      excerpt: 'Meet the children whose lives have been transformed through our educational support programs.',
      author: 'Grace Adebayo',
      date: '2024-02-28',
      category: 'Education',
      image: 'https://images.pexels.com/photos/8535309/pexels-photo-8535309.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '7 min read'
    },
    {
      id: 5,
      title: 'Volunteer Spotlight: Making a Difference Together',
      excerpt: 'Celebrating our amazing volunteers and the incredible impact they make in our communities.',
      author: 'Febisola Okonkwo',
      date: '2024-02-20',
      category: 'Volunteers',
      image: 'https://images.pexels.com/photos/8535292/pexels-photo-8535292.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '4 min read'
    },
    {
      id: 6,
      title: '2024 Goals: Expanding Our Reach and Impact',
      excerpt: 'Our ambitious plans for 2024 include new programs, partnerships, and innovative approaches to child welfare.',
      author: 'Dr. Adaora Nkem',
      date: '2024-02-15',
      category: 'Updates',
      image: 'https://images.pexels.com/photos/8535230/pexels-photo-8535230.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '5 min read'
    },
  ];

  const socialFeeds = [
    {
      platform: 'Instagram',
      icon: Instagram,
      handle: '@tabitha_home',
      url: 'https://www.instagram.com/tabitha_home/?hl=en',
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
      posts: [
        {
          image: 'https://images.pexels.com/photos/8535292/pexels-photo-8535292.jpeg?auto=compress&cs=tinysrgb&w=400',
          caption: 'Beautiful smiles from our Back-to-School program! 📚✨ #TabithaHome #Education',
          likes: '145',
          date: '2 days ago'
        },
        {
          image: 'https://images.pexels.com/photos/8923183/pexels-photo-8923183.jpeg?auto=compress&cs=tinysrgb&w=400',
          caption: 'Girls coding their way to the future! 💻👩‍💻 #GirlsTech #Empowerment',
          likes: '89',
          date: '4 days ago'
        }
      ]
    },
    {
      platform: 'Facebook',
      icon: Facebook,
      handle: 'Tabitha Home Nigeria',
      url: 'https://web.facebook.com/tabithahomeng',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      posts: [
        {
          image: 'https://images.pexels.com/photos/8923182/pexels-photo-8923182.jpeg?auto=compress&cs=tinysrgb&w=400',
          caption: 'Thank you to all our healthcare volunteers who made this medical outreach possible!',
          likes: '234',
          date: '3 days ago'
        }
      ]
    },
    {
      platform: 'YouTube',
      icon: Youtube,
      handle: 'Tabitha Home',
      url: 'https://www.youtube.com/@tabithahome1',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      posts: [
        {
          image: 'https://images.pexels.com/photos/8535309/pexels-photo-8535309.jpeg?auto=compress&cs=tinysrgb&w=400',
          caption: 'New video: Impact Stories - Education Changes Lives',
          likes: '456',
          date: '1 week ago'
        }
      ]
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-teal-600 to-teal-700 text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">News & Blog</h1>
            <p className="text-xl text-teal-100 leading-relaxed">
              Stay updated with our latest news, program updates, success stories, 
              and insights from our work with vulnerable children.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Story</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-teal-50 rounded-2xl overflow-hidden">
              <div className="h-80 lg:h-96">
                <img
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 lg:p-12">
                <div className="flex items-center text-teal-600 mb-4">
                  <span className="bg-teal-100 px-3 py-1 rounded-full text-sm font-medium">
                    {blogPosts[0].category}
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  {blogPosts[0].title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-gray-500 text-sm">
                    <User className="w-4 h-4 mr-2" />
                    <span>{blogPosts[0].author}</span>
                    <span className="mx-2">•</span>
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>{new Date(blogPosts[0].date).toLocaleDateString()}</span>
                    <span className="mx-2">•</span>
                    <span>{blogPosts[0].readTime}</span>
                  </div>
                  <button className="text-teal-600 font-medium hover:text-teal-700 inline-flex items-center">
                    Read More
                    <ArrowRight className="ml-1 w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <motion.div
                className="mb-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-gray-900">Latest Posts</h2>
              </motion.div>

              <div className="space-y-8">
                {blogPosts.slice(1).map((post, index) => (
                  <motion.article
                    key={post.id}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:h-48 h-64">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="md:col-span-2 p-6">
                        <div className="flex items-center mb-3">
                          <span className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-600">
                            {post.category}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-teal-600 transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-gray-500 text-sm">
                            <User className="w-4 h-4 mr-1" />
                            <span>{post.author}</span>
                            <span className="mx-2">•</span>
                            <Calendar className="w-4 h-4 mr-1" />
                            <span>{new Date(post.date).toLocaleDateString()}</span>
                            <span className="mx-2">•</span>
                            <span>{post.readTime}</span>
                          </div>
                          <button className="text-teal-600 font-medium hover:text-teal-700 inline-flex items-center">
                            Read More
                            <ArrowRight className="ml-1 w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Social Media Feeds */}
              <motion.div
                className="bg-white rounded-2xl shadow-lg p-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-6">Follow Our Social Media</h3>
                <div className="space-y-6">
                  {socialFeeds.map((feed) => (
                    <div key={feed.platform} className="border-b border-gray-100 last:border-0 pb-6 last:pb-0">
                      <div className="flex items-center mb-4">
                        <div className={`w-10 h-10 ${feed.bgColor} rounded-full flex items-center justify-center mr-3`}>
                          <feed.icon className={`w-5 h-5 ${feed.color}`} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{feed.platform}</h4>
                          <a 
                            href={feed.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-gray-600 hover:text-teal-600"
                          >
                            {feed.handle}
                          </a>
                        </div>
                      </div>
                      {feed.posts.map((post, postIndex) => (
                        <div key={postIndex} className="flex items-start space-x-3 mb-3 last:mb-0">
                          <img
                            src={post.image}
                            alt="Social post"
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-gray-600 mb-1">{post.caption}</p>
                            <div className="flex items-center text-xs text-gray-500">
                              <span>{post.likes} likes</span>
                              <span className="mx-1">•</span>
                              <span>{post.date}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Newsletter Signup */}
              <motion.div
                className="bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-2xl p-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl font-bold mb-3">Stay Updated</h3>
                <p className="text-teal-100 mb-4 text-sm">
                  Subscribe to our newsletter for the latest updates on our programs and impact.
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-4 py-2 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                  <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                    Subscribe
                  </button>
                </div>
              </motion.div>

              {/* Categories */}
              <motion.div
                className="bg-white rounded-2xl shadow-lg p-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">Categories</h3>
                <div className="space-y-2">
                  {['Programs', 'Community', 'Healthcare', 'Education', 'Volunteers', 'Updates'].map((category) => (
                    <button
                      key={category}
                      className="block w-full text-left px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-teal-600 transition-colors"
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;