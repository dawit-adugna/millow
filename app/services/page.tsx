import { Metadata } from 'next'
import Link from 'next/link'
import {
  Globe,
  Smartphone,
  TrendingUp,
  Users,
  Database,
  Cloud,
  Shield,
  Palette,
  ArrowRight,
  CheckCircle,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services - Mazaber',
  description: 'Explore our comprehensive digital services including web development, mobile apps, digital marketing, and IT consulting.',
}

const services = [
  {
    id: 'web',
    name: 'Web Development',
    description: 'Custom websites and web applications built with cutting-edge technologies.',
    icon: Globe,
    features: [
      'Responsive website design',
      'E-commerce solutions',
      'Content management systems',
      'Progressive web apps',
      'API development & integration',
      'Performance optimization',
    ],
    color: 'primary',
  },
  {
    id: 'mobile',
    name: 'Mobile App Development',
    description: 'Native and cross-platform mobile applications for iOS and Android.',
    icon: Smartphone,
    features: [
      'iOS app development',
      'Android app development',
      'Cross-platform solutions (React Native, Flutter)',
      'App store optimization',
      'Push notifications',
      'Offline functionality',
    ],
    color: 'secondary',
  },
  {
    id: 'marketing',
    name: 'Digital Marketing',
    description: 'Strategic digital marketing to grow your online presence and reach.',
    icon: TrendingUp,
    features: [
      'Search engine optimization (SEO)',
      'Social media marketing',
      'Content marketing',
      'Email marketing campaigns',
      'Pay-per-click advertising',
      'Analytics & reporting',
    ],
    color: 'primary',
  },
  {
    id: 'consulting',
    name: 'IT Consulting',
    description: 'Expert guidance on digital transformation and technology adoption.',
    icon: Users,
    features: [
      'Digital transformation strategy',
      'Technology assessment',
      'System architecture design',
      'Project management',
      'Training & workshops',
      'Ongoing support & maintenance',
    ],
    color: 'secondary',
  },
  {
    id: 'database',
    name: 'Database Solutions',
    description: 'Robust database design, management, and optimization services.',
    icon: Database,
    features: [
      'Database design & modeling',
      'Data migration',
      'Performance tuning',
      'Backup & recovery solutions',
      'Data analytics',
      'Database security',
    ],
    color: 'primary',
  },
  {
    id: 'cloud',
    name: 'Cloud Services',
    description: 'Cloud infrastructure setup, migration, and management.',
    icon: Cloud,
    features: [
      'Cloud migration',
      'AWS, Azure, GCP deployment',
      'Serverless architecture',
      'DevOps implementation',
      'Container orchestration',
      'Cost optimization',
    ],
    color: 'secondary',
  },
  {
    id: 'security',
    name: 'Cybersecurity',
    description: 'Comprehensive security solutions to protect your digital assets.',
    icon: Shield,
    features: [
      'Security audits',
      'Vulnerability assessment',
      'Penetration testing',
      'Security policy development',
      'Incident response planning',
      'Compliance consulting',
    ],
    color: 'primary',
  },
  {
    id: 'design',
    name: 'UI/UX Design',
    description: 'Beautiful and intuitive user interfaces that delight users.',
    icon: Palette,
    features: [
      'User research & analysis',
      'Wireframing & prototyping',
      'Visual design',
      'Interaction design',
      'Usability testing',
      'Design systems',
    ],
    color: 'secondary',
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-24 sm:py-32">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Our <span className="text-gradient">Services</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              We offer a comprehensive range of digital services to help your business
              thrive in the digital age. From concept to deployment and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-12 lg:gap-16">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className={`rounded-xl p-3 ${
                        service.color === 'primary'
                          ? 'bg-primary-100'
                          : 'bg-secondary-100'
                      }`}
                    >
                      <service.icon
                        className={`h-8 w-8 ${
                          service.color === 'primary'
                            ? 'text-primary-600'
                            : 'text-secondary-600'
                        }`}
                      />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">{service.name}</h2>
                  </div>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <CheckCircle
                          className={`h-5 w-5 flex-shrink-0 ${
                            service.color === 'primary'
                              ? 'text-primary-600'
                              : 'text-secondary-600'
                          }`}
                        />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  className={`${index % 2 === 1 ? 'lg:order-1' : ''} ${
                    service.color === 'primary' ? 'bg-primary-50' : 'bg-secondary-50'
                  } rounded-2xl p-12 flex items-center justify-center`}
                >
                  <service.icon
                    className={`h-32 w-32 ${
                      service.color === 'primary'
                        ? 'text-primary-300'
                        : 'text-secondary-300'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="section-heading">Our Process</h2>
            <p className="section-subheading mx-auto">
              A proven methodology that ensures successful project delivery.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', description: 'We understand your needs, goals, and challenges through in-depth consultation.' },
              { step: '02', title: 'Planning', description: 'We create a detailed roadmap with timelines, milestones, and deliverables.' },
              { step: '03', title: 'Development', description: 'Our team builds your solution using agile methodology and best practices.' },
              { step: '04', title: 'Delivery', description: 'We deploy, test, and provide ongoing support to ensure success.' },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="text-6xl font-bold text-primary-100">{item.step}</div>
                <h3 className="mt-2 text-xl font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 py-16 sm:py-24">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Get Started?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-100">
              Let&apos;s discuss your project and find the perfect solution for your needs.
            </p>
            <div className="mt-10">
              <Link
                href="/contact"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-primary-600 shadow-sm hover:bg-primary-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors inline-flex items-center"
              >
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
