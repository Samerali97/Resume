import { RefreshCw, MessageCircle, Users, BookOpen } from "lucide-react";
import Container from "../components/PageContent/Container";
import Card from "../components/UI/Card";
import SectionHeading from "../components/Headers/SectionHeading";
import Reveal from "../components/Animations/Reveal";

const focusAreas = [
  {
    icon: RefreshCw,
    title: "Adaptability",
    description:
      "Staying flexible, embracing new challenges, and adjusting as needs evolve.",
  },
  {
    icon: MessageCircle,
    title: "Communication",
    description:
      "Listening, sharing ideas clearly, and keeping collaboration productive.",
  },
  {
    icon: Users,
    title: "Teamwork",
    description:
      "Working together to combine perspectives and deliver thoughtful solutions.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description:
      "Continuing to grow as a developer and sharing what I learn with others.",
  },
];

const AboutContainer = () => {
  return (
    <section id="about" className="py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="A little about me"
            description="The experiences, interests, and values I bring to the work I do."
          />
        </Reveal>

        <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal delay={0.15}>
            <div className="text-muted space-y-6 text-base leading-8">
              <p>
                I was born and raised in Louisville, Kentucky, and graduated
                from the University of South Florida in December 2020. A fun
                fact about me: while living in Jordan, I played professional
                basketball on the Jordan national team.
              </p>

              <p>
                I started learning React in 2018 and have worked with it ever
                since. I enjoy continuing to learn beyond frontend development,
                including exploring backend development with Java Spring Boot
                and pursuing certifications across AWS and Microsoft.
              </p>

              <p>
                I'm a multitasker who values adaptability, communication, and
                teamwork. My goal is to keep learning, teach others, and bring
                ideas together in creative ways to find better solutions for
                clients and deliver results everyone feels good about.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="grid gap-4 sm:grid-cols-2">
              {focusAreas.map((area) => {
                const Icon = area.icon;

                return (
                  <Card
                    key={area.title}
                    className="hover:border-primary/50 transition-colors duration-200"
                  >
                    <div className="bg-primary/10 text-primary mb-4 inline-flex rounded-lg p-3">
                      <Icon size={22} aria-hidden="true" />
                    </div>

                    <h3 className="text-text mb-2 font-semibold">
                      {area.title}
                    </h3>

                    <p className="text-muted text-sm leading-6">
                      {area.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};

export default AboutContainer;
