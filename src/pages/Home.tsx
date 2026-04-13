import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Rabbit, Star, Heart, GraduationCap, Users, Sparkles, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: Star,
    title: 'Play-Based Learning',
    description: 'We believe children learn best when they are having fun and exploring their interests.',
    color: 'bg-bunny-pink',
  },
  {
    icon: Heart,
    title: 'Nurturing Environment',
    description: 'A safe, loving, and supportive space where every child feels valued and heard.',
    color: 'bg-bunny-blue',
  },
  {
    icon: GraduationCap,
    title: 'Expert Educators',
    description: 'Our passionate teachers are dedicated to early childhood development and growth.',
    color: 'bg-bunny-yellow',
  },
  {
    icon: Users,
    title: 'Small Class Sizes',
    description: 'Personalized attention ensures each child receives the guidance they need to thrive.',
    color: 'bg-bunny-green',
  },
];

const stats = [
  { label: 'Happy Kids', value: '500+' },
  { label: 'Expert Teachers', value: '25+' },
  { label: 'Years of Excellence', value: '10+' },
  { label: 'Activities', value: '50+' },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-bunny-pink/5 via-white to-bunny-blue/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center space-x-2 bg-bunny-pink/10 px-4 py-2 rounded-full text-bunny-pink font-bold text-sm uppercase tracking-wider">
                <Sparkles className="h-4 w-4" />
                <span>Welcome to Bunnyland</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight">
                Where Every Child <span className="text-bunny-pink">Hops</span> Into <span className="text-bunny-blue">Success!</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                Experience a world of wonder, creativity, and joy. At Bunnyland Playway School, we nurture young minds through play, discovery, and love.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/contact"
                  className="bg-bunny-pink text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-bunny-pink/90 transition-all shadow-xl shadow-bunny-pink/30 flex items-center justify-center group"
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/about"
                  className="bg-white text-bunny-blue border-2 border-bunny-blue px-8 py-4 rounded-full font-bold text-lg hover:bg-bunny-blue hover:text-white transition-all flex items-center justify-center"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                <img
                  src="https://picsum.photos/seed/kids-playing/800/1000"
                  alt="Happy kids playing"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Decorative elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-10 -right-10 bg-bunny-yellow p-6 rounded-3xl shadow-xl z-20"
              >
                <Star className="h-12 w-12 text-white" />
              </motion.div>
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-10 -left-10 bg-bunny-green p-6 rounded-3xl shadow-xl z-20"
              >
                <Heart className="h-12 w-12 text-white" />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Background blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-30">
          <div className="absolute top-20 right-[10%] w-96 h-96 bg-bunny-pink rounded-full blur-[100px]" />
          <div className="absolute bottom-20 left-[10%] w-96 h-96 bg-bunny-blue rounded-full blur-[100px]" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center space-y-2"
              >
                <div className="text-4xl md:text-5xl font-extrabold text-bunny-pink">{stat.value}</div>
                <div className="text-gray-600 font-medium text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-bunny-blue/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Why Choose Bunnyland?</h2>
            <p className="text-xl text-gray-600">
              We provide a holistic learning experience that focuses on social, emotional, and cognitive development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-bunny-blue/5 border border-bunny-pink/5 group"
              >
                <div className={`${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-white transform group-hover:rotate-12 transition-transform`}>
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-bunny-pink rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-bunny-pink/20"
          >
            <div className="relative z-10 space-y-8 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                Ready to Give Your Child the Best Start?
              </h2>
              <p className="text-xl text-white/90 leading-relaxed">
                Admissions are now open for the upcoming academic year. Join our vibrant community and let your child's imagination soar!
              </p>
              <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Link
                  to="/contact"
                  className="bg-white text-bunny-pink px-10 py-5 rounded-full font-bold text-xl hover:bg-bunny-yellow hover:text-gray-900 transition-all shadow-xl"
                >
                  Apply Now
                </Link>
                <Link
                  to="/programs"
                  className="bg-bunny-blue text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-white hover:text-bunny-blue transition-all shadow-xl"
                >
                  Explore Programs
                </Link>
              </div>
            </div>

            {/* Decorative icons */}
            <Rabbit className="absolute -bottom-10 -left-10 h-64 w-64 text-white/10 rotate-12" />
            <Sparkles className="absolute top-10 right-10 h-32 w-32 text-white/10" />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
