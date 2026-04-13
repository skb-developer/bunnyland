import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Baby, Palette, Music, BookOpen, Bike, Zap, CheckCircle2 } from 'lucide-react';

const programs = [
  {
    title: 'Toddler Program',
    age: '1.5 - 2.5 Years',
    icon: Baby,
    color: 'bg-bunny-pink',
    description: 'Focusing on sensory exploration, social interaction, and basic motor skills in a loving environment.',
    features: ['Sensory Play', 'Story Time', 'Social Interaction', 'Music & Movement'],
    image: 'https://picsum.photos/seed/toddler/600/400',
  },
  {
    title: 'Pre-Kindergarten',
    age: '2.5 - 3.5 Years',
    icon: Palette,
    color: 'bg-bunny-blue',
    description: 'Encouraging curiosity and independence through creative arts, language development, and group activities.',
    features: ['Art & Craft', 'Language Skills', 'Group Games', 'Basic Math Concepts'],
    image: 'https://picsum.photos/seed/prek/600/400',
  },
  {
    title: 'Kindergarten',
    age: '3.5 - 5 Years',
    icon: BookOpen,
    color: 'bg-bunny-green',
    description: 'Preparing children for formal schooling with a strong foundation in literacy, numeracy, and critical thinking.',
    features: ['Literacy & Phonics', 'Advanced Math', 'Science Discovery', 'Problem Solving'],
    image: 'https://picsum.photos/seed/kinder/600/400',
  },
];

const activities = [
  { icon: Music, title: 'Music & Dance', color: 'text-bunny-purple' },
  { icon: Palette, title: 'Creative Arts', color: 'text-bunny-pink' },
  { icon: Bike, title: 'Physical Play', color: 'text-bunny-blue' },
  { icon: Zap, title: 'STEM Fun', color: 'text-bunny-yellow' },
];

export default function Programs() {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Our Learning <span className="text-bunny-blue">Programs</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Tailored educational journeys designed to spark curiosity and foster growth at every stage of early childhood.
          </p>
        </div>

        {/* Programs List */}
        <div className="space-y-32 mb-32">
          {programs.map((program, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col lg:flex-row gap-12 items-center ${
                idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="flex-1 space-y-8">
                <div className={`${program.color} w-20 h-20 rounded-3xl flex items-center justify-center text-white shadow-xl`}>
                  <program.icon className="h-10 w-10" />
                </div>
                <div className="space-y-4">
                  <div className="text-bunny-pink font-bold text-xl">{program.age}</div>
                  <h2 className="text-4xl font-bold text-gray-900">{program.title}</h2>
                  <p className="text-xl text-gray-600 leading-relaxed">{program.description}</p>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {program.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center space-x-3 text-gray-700 font-medium">
                      <CheckCircle2 className="h-6 w-6 text-bunny-green" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`${program.color} text-white px-8 py-4 rounded-full font-bold text-lg inline-block hover:opacity-90 transition-all shadow-xl`}
                >
                  Enroll in {program.title}
                </Link>
              </div>
              <div className="flex-1 w-full">
                <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full aspect-[4/3] object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extra Activities */}
        <div className="bg-bunny-pink/5 rounded-[4rem] p-12 md:p-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Enrichment Activities</h2>
            <p className="text-xl text-gray-600">Beyond the classroom, we offer a variety of fun-filled learning experiences.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {activities.map((activity, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="bg-white p-8 rounded-3xl shadow-lg text-center space-y-4"
              >
                <div className={`${activity.color} flex justify-center`}>
                  <activity.icon className="h-12 w-12" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{activity.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
