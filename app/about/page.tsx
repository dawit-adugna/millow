import { Metadata } from 'next'
import { Target, Eye, Heart, Users, Award, Lightbulb } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us - Mazaber',
  description: 'Learn about Mazaber, our mission, vision, and the team behind Ethiopian digital innovation.',
}

const values = [
  {
    name: 'Innovation',
    description: 'We embrace new technologies and creative solutions to solve complex problems.',
    icon: Lightbulb,
  },
  {
    name: 'Excellence',
    description: 'We are committed to delivering high-quality work that exceeds expectations.',
    icon: Award,
  },
  {
    name: 'Collaboration',
    description: 'We work closely with our clients as partners in their digital journey.',
    icon: Users,
  },
  {
    name: 'Integrity',
    description: 'We operate with honesty, transparency, and ethical business practices.',
    icon: Heart,
  },
]

const team = [
  {
    name: 'Dawit Adugna',
    role: 'Founder & CEO',
    description: 'Visionary leader with 10+ years in software development and digital strategy.',
  },
  {
    name: 'Sara Bekele',
    role: 'CTO',
    description: 'Technical expert specializing in scalable systems and cloud architecture.',
  },
  {
    name: 'Yonas Tesfaye',
    role: 'Lead Developer',
    description: 'Full-stack developer passionate about creating seamless user experiences.',
  },
  {
    name: 'Meron Hailu',
    role: 'Design Lead',
    description: 'Creative designer focused on intuitive and beautiful digital interfaces.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-24 sm:py-32">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              About <span className="text-gradient">Mazaber</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              We are a team of passionate technologists dedicated to empowering Ethiopian
              businesses through innovative digital solutions. Our mission is to bridge
              the digital gap and drive economic growth through technology.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div className="bg-primary-50 rounded-2xl p-8 lg:p-12">
              <div className="flex items-center gap-4 mb-6">
                <div className="rounded-xl bg-primary-100 p-3">
                  <Target className="h-8 w-8 text-primary-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To empower Ethiopian businesses and entrepreneurs with world-class digital
                solutions that drive growth, efficiency, and innovation. We believe technology
                should be accessible to all, and we are committed to making that vision a reality.
              </p>
            </div>
            <div className="bg-secondary-50 rounded-2xl p-8 lg:p-12">
              <div className="flex items-center gap-4 mb-6">
                <div className="rounded-xl bg-secondary-100 p-3">
                  <Eye className="h-8 w-8 text-secondary-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To be the leading digital solutions provider in Ethiopia and East Africa,
                known for our innovation, quality, and commitment to customer success.
                We envision a digitally transformed Ethiopia where technology drives
                sustainable development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="section-heading">Our Values</h2>
            <p className="section-subheading mx-auto">
              The principles that guide everything we do.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.name}
                className="bg-white rounded-2xl p-6 shadow-sm ring-1 ring-gray-900/5 text-center"
              >
                <div className="mx-auto rounded-xl bg-primary-100 p-3 w-fit">
                  <value.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="mt-4 font-semibold text-gray-900">{value.name}</h3>
                <p className="mt-2 text-sm text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="section-heading">Meet Our Team</h2>
            <p className="section-subheading mx-auto">
              The talented people behind Mazaber&apos;s success.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-gray-50 rounded-2xl p-6 text-center"
              >
                <div className="mx-auto h-24 w-24 rounded-full bg-gradient-to-br from-primary-400 to-secondary-400 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="mt-4 font-semibold text-gray-900">{member.name}</h3>
                <p className="text-sm text-primary-600">{member.role}</p>
                <p className="mt-2 text-sm text-gray-600">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 sm:py-32 bg-gray-900 text-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Story</h2>
            <div className="mt-8 space-y-6 text-gray-300 text-left">
              <p>
                Mazaber was founded in 2019 with a simple but powerful vision: to bring
                world-class digital solutions to Ethiopian businesses. The name &quot;Mazaber&quot;
                reflects our commitment to being a force for positive change in the
                Ethiopian tech landscape.
              </p>
              <p>
                Starting as a small team of three developers, we have grown into a
                full-service digital agency serving clients across various industries.
                From e-commerce platforms to enterprise solutions, we have delivered
                projects that have transformed how businesses operate.
              </p>
              <p>
                Today, we continue to push boundaries, exploring new technologies and
                methodologies to better serve our clients. Our journey is just beginning,
                and we are excited about the future of technology in Ethiopia.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
