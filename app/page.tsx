import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Section from '@/components/Section';
import RoleCard from '@/components/RoleCard';
import ProjectCard from '@/components/ProjectCard';
import ExperienceCard from '@/components/ExperienceCard';
import ContactLinks from '@/components/ContactLinks';
import SkillsCloud from '@/components/SkillsCloud';

import { profile } from '@/data/profile';
import { roles } from '@/data/roles';
import { projects } from '@/data/projects';
import { experiences } from '@/data/experiences';
import { education } from '@/data/education';
import { contactLinks } from '@/data/links';
import { skills } from '@/data/skills';

export default function Home() {
  return (
    <>
      <Header />

      <main className="pt-20">
        {/* Section Hero */}
        <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
              {profile.name}
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-6">
              {profile.title}
            </p>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
              {profile.bio}
            </p>
            {profile.location && (
              <p className="text-gray-500">
                📍 {profile.location}
              </p>
            )}
          </div>
        </section>

        {/* Section Rôles */}
        <Section
          id="roles"
          title="Mes Rôles"
          subtitle="Les organisations où je contribue activement"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roles.map((role) => (
              <RoleCard key={role.id} role={role} />
            ))}
          </div>
        </Section>

        {/* Section Projets */}
        <Section
          id="projects"
          title="Projets"
          subtitle="Une sélection de mes réalisations"
          className="bg-gray-50"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </Section>

        {/* Section Expérience */}
        <Section
          id="experience"
          title="Expérience Professionnelle"
          subtitle="Mon parcours professionnel"
        >
          <div className="max-w-4xl mx-auto space-y-6">
            {experiences.map((experience) => (
              <ExperienceCard key={experience.id} experience={experience} />
            ))}
          </div>
        </Section>

        {/* Section Formation */}
        <Section
          title="Formation"
          subtitle="Mon parcours académique"
          className="bg-gray-50"
        >
          <div className="max-w-4xl mx-auto space-y-6">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{edu.degree}</h3>
                    <p className="text-blue-600 font-semibold">{edu.school}</p>
                  </div>
                  <span className="text-sm text-gray-500 whitespace-nowrap ml-4">
                    {edu.period}
                  </span>
                </div>
                {edu.description && (
                  <p className="text-gray-700">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </Section>

        {/* Section Compétences */}
        <Section
          title="Compétences"
          subtitle="Technologies et outils que je maîtrise"
        >
          <div className="max-w-5xl mx-auto">
            <SkillsCloud skills={skills} />
          </div>
        </Section>

        {/* Section Contact */}
        <Section
          id="contact"
          title="Contact"
          subtitle="Restons en contact"
          className="bg-gradient-to-br from-blue-50 to-indigo-100"
        >
          <ContactLinks links={contactLinks} />
        </Section>
      </main>

      <Footer />
    </>
  );
}
