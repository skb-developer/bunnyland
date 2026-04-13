import { motion } from 'motion/react';
import { Rabbit, Target, Heart, Eye, Users, Award, ShieldCheck, Smile } from 'lucide-react';

const values = [
  { icon: Heart, title: 'Love & Care', description: 'Every child is treated with the utmost love and respect.' },
  { icon: Target, title: 'Holistic Growth', description: 'Focusing on physical, emotional, and cognitive development.' },
  { icon: ShieldCheck, title: 'Safe Environment', description: 'A secure and monitored space for your peace of mind.' },
  { icon: Smile, title: 'Joyful Learning', description: 'Making education an exciting adventure every single day.' },
];

const team = [
  { name: 'Mrs. Sarah Bunny', role: 'Founder & Principal', image: 'https://picsum.photos/seed/principal/400/400' },
  { name: 'Ms. Emily Green', role: 'Senior Educator', image: 'https://picsum.photos/seed/teacher1/400/400' },
  { name: 'Mr. David Blue', role: 'Activity Coordinator', image: 'https://picsum.photos/seed/teacher2/400/400' },
  { name: 'Ms. Lily Pink', role: 'Toddler Specialist', image: 'https://picsum.photos/seed/teacher3/400/400' },
];

export default function About() {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 bg-bunny-pink/10 px-4 py-2 rounded-full text-bunny-pink font-bold text-sm uppercase tracking-wider"
          >
            <Rabbit className="h-4 w-4" />
            <span>Our Story</span>
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Nurturing Young Minds Since <span className="text-bunny-pink">2014</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Bunnyland Playway School was founded with a simple vision: to create a home away from home where children can explore, learn, and grow at their own pace.
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-bunny-blue/5 p-12 rounded-[3rem] space-y-6 border border-bunny-blue/10"
          >
            <div className="bg-bunny-blue w-16 h-16 rounded-2xl flex items-center justify-center text-white">
              <Eye className="h-8 w-8" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Our Vision</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              To be a global leader in early childhood education, fostering a generation of confident, creative, and compassionate lifelong learners who are ready to take on the world.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-bunny-pink/5 p-12 rounded-[3rem] space-y-6 border border-bunny-pink/10"
          >
            <div className="bg-bunny-pink w-16 h-16 rounded-2xl flex items-center justify-center text-white">
              <Target className="h-8 w-8" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              To provide a safe, nurturing, and stimulating environment that encourages exploration, creativity, and social interaction through play-based learning and expert guidance.
            </p>
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">The pillars that define our educational philosophy.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center space-y-4 p-8 rounded-3xl hover:bg-gray-50 transition-colors"
              >
                <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-lg text-bunny-pink">
                  <value.icon className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">The passionate hearts behind Bunnyland.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="relative mb-6 rounded-[2.5rem] overflow-hidden shadow-xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bunny-pink/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-center space-y-1">
                  <h3 className="text-2xl font-bold text-gray-900">{member.name}</h3>
                  <p className="text-bunny-pink font-bold">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
