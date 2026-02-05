import Link from 'next/link'
import {
  Globe,
  Smartphone,
  TrendingUp,
  Users,
  CheckCircle,
  ArrowRight,
  Zap,
  Shield,
  Clock
} from 'lucide-react'

const features = [
  {
    name: 'Web Development',
    description: 'Custom websites and web applications built with modern technologies for optimal performance.',
    icon: Globe,
  },
  {
    name: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications for iOS and Android devices.',
    icon: Smartphone,
  },
  {
    name: 'Digital Marketing',
    description: 'Strategic digital marketing solutions to grow your online presence and reach.',
    icon: TrendingUp,
  },
  {
    name: 'IT Consulting',
    description: 'Expert guidance on digital transformation and technology adoption for your business.',
    icon: Users,
  },
]

const stats = [
  { id: 1, name: 'Projects Completed', value: '50+' },
  { id: 2, name: 'Happy Clients', value: '40+' },
  { id: 3, name: 'Years Experience', value: '5+' },
  { id: 4, name: 'Team Members', value: '15+' },
]

const whyChooseUs = [
  {
    name: 'Fast Delivery',
    description: 'We deliver projects on time without compromising quality.',
    icon: Zap,
  },
  {
    name: 'Secure Solutions',
    description: 'Security-first approach in all our development practices.',
    icon: Shield,
  },
  {
    name: '24/7 Support',
    description: 'Round-the-clock support to ensure your systems run smoothly.',
    icon: Clock,
  },
]

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        <div className="container-custom relative py-24 sm:py-32">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Ethiopian Digital{' '}
              <span className="text-gradient">Innovation</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Mazaber empowers Ethiopian businesses with cutting-edge digital solutions.
              From web development to mobile apps, we transform your vision into reality.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link href="/contact" className="btn-primary">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link href="/services" className="btn-secondary">
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary-600 py-16">
        <div className="container-custom">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-10 text-center lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.id} className="mx-auto flex max-w-xs flex-col gap-y-2">
                <dt className="text-base leading-7 text-primary-100">{stat.name}</dt>
                <dd className="order-first text-4xl font-bold tracking-tight text-white">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="section-heading">Our Services</h2>
            <p className="section-subheading mx-auto">
              We offer comprehensive digital solutions tailored to your business needs.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
              {features.map((feature) => (
                <div key={feature.name} className="flex flex-col items-start">
                  <div className="rounded-xl bg-primary-100 p-3 ring-1 ring-primary-200">
                    <feature.icon className="h-6 w-6 text-primary-600" aria-hidden="true" />
                  </div>
                  <dt className="mt-4 font-semibold text-gray-900">{feature.name}</dt>
                  <dd className="mt-2 leading-7 text-gray-600">{feature.description}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-16 flex justify-center">
            <Link href="/services" className="btn-primary">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:gap-x-12">
            <div>
              <h2 className="section-heading">Why Choose Mazaber?</h2>
              <p className="section-subheading">
                We combine local expertise with global standards to deliver exceptional
                digital solutions for Ethiopian businesses.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  'Local team with international experience',
                  'Understanding of Ethiopian market needs',
                  'Competitive pricing with premium quality',
                  'Long-term partnership approach',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary-600" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:grid-cols-1">
              {whyChooseUs.map((item) => (
                <div
                  key={item.name}
                  className="bg-white rounded-2xl p-6 shadow-sm ring-1 ring-gray-900/5"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-primary-100 p-2">
                      <item.icon className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.name}</h3>
                      <p className="mt-1 text-sm text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 py-16 sm:py-24">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Transform Your Business?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-100">
              Let&apos;s discuss how we can help you achieve your digital goals.
              Get in touch with our team today.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/contact"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-primary-600 shadow-sm hover:bg-primary-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors"
              >
                Contact Us
              </Link>
              <Link
                href="/about"
                className="text-base font-semibold leading-6 text-white hover:text-primary-100"
              >
                Learn More <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
