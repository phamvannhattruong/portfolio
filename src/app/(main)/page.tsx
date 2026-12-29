import {
  Badge,
  Button,
  Card,
  Column,
  Grid,
  Heading,
  Icon,
  LetterFx,
  Line,
  Media,
  Row,
  Schema,
  ScrollToTop,
  StatusIndicator,
  Tag,
  Text,
} from "@once-ui-system/core";
import { Navbar } from "@/components/Navbar";
import { portfolio } from "@/resources/portfolio";
import { baseURL, meta } from "@/resources/seo";

export default function Home() {
  const { person, skills, experience, projects, education } = portfolio;

  return (
    <Column fillWidth minHeight="100vh" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={meta.home.title}
        description={meta.home.description}
        path={meta.home.path}
      />

      <Navbar />

      <Column
        as="main"
        fillWidth
        maxWidth="m"
        paddingX="24"
        paddingY="48"
        gap="104"
      >
        {/* Hero Section */}
        <Column
          fillWidth
          horizontal="center"
          align="center"
          gap="24"
          paddingTop="32"
        >
          <Badge
            textVariant="code-default-s"
            border="neutral-alpha-medium"
            onBackground="neutral-medium"
            vertical="center"
            gap="8"
          >
            <StatusIndicator color="green" size="s" />
            <Text marginX="4">
              <LetterFx trigger="instant">{person.availability}</LetterFx>
            </Text>
          </Badge>

          <Column gap="12" horizontal="center" align="center" maxWidth="s">
            <Heading variant="display-strong-l" wrap="balance">
              {person.name}
            </Heading>
            <Text variant="heading-default-l" onBackground="brand-weak">
              {person.role}
            </Text>
            <Text
              variant="body-default-l"
              onBackground="neutral-weak"
              wrap="balance"
              marginTop="8"
            >
              {person.tagline}
            </Text>
          </Column>

          <Row gap="12" wrap horizontal="center" marginTop="8">
            <Button href="#projects" variant="primary" size="m" arrowIcon>
              View Projects
            </Button>
            <Button
              href={person.github}
              variant="secondary"
              size="m"
              prefixIcon="github"
            >
              GitHub
            </Button>
            <Button
              href={person.linkedin}
              variant="secondary"
              size="m"
              prefixIcon="linkedin"
            >
              LinkedIn
            </Button>
            <Button
              href={`mailto:${person.email}`}
              variant="tertiary"
              size="m"
              prefixIcon="email"
            >
              Email
            </Button>
          </Row>
        </Column>

        {/* About & Technical Skills */}
        <Column id="about" fillWidth gap="24">
          <Column gap="8">
            <Text variant="code-default-xs" onBackground="brand-weak">
              01 / ABOUT &amp; SKILLS
            </Text>
            <Heading as="h2" variant="display-strong-xs">
              Engineering Summary &amp; Technical Stack
            </Heading>
          </Column>

          <Card
            padding="24"
            radius="l"
            direction="column"
            gap="16"
            border="neutral-alpha-medium"
            background="surface"
            fillWidth
          >
            <Row gap="8" vertical="center">
              <Icon name="sparkles" size="s" onBackground="brand-weak" />
              <Heading as="h3" variant="heading-strong-s">
                Professional Summary
              </Heading>
            </Row>
            <Text variant="body-default-m" onBackground="neutral-weak">
              {person.about}
            </Text>
            <Row gap="16" wrap vertical="center" marginTop="4">
              <Row gap="8" vertical="center">
                <Icon name="location" size="xs" onBackground="neutral-weak" />
                <Text variant="label-default-s" onBackground="neutral-weak">
                  {person.location}
                </Text>
              </Row>
              <Row gap="8" vertical="center">
                <Icon name="email" size="xs" onBackground="neutral-weak" />
                <Text variant="label-default-s" onBackground="neutral-weak">
                  {person.email}
                </Text>
              </Row>
            </Row>
          </Card>

          <Grid columns="2" s={{ columns: 1 }} gap="16" fillWidth>
            {skills.map((group) => (
              <Card
                key={group.category}
                padding="24"
                radius="l"
                direction="column"
                gap="16"
                border="neutral-alpha-medium"
                background="surface"
              >
                <Row gap="8" vertical="center">
                  <Icon name="code" size="s" onBackground="brand-weak" />
                  <Heading as="h3" variant="heading-strong-s">
                    {group.category}
                  </Heading>
                </Row>
                <Row gap="8" wrap>
                  {group.items.map((skill) => (
                    <Tag key={skill} size="s" scheme="neutral">
                      {skill}
                    </Tag>
                  ))}
                </Row>
              </Card>
            ))}
          </Grid>
        </Column>

        {/* Experience Section */}
        <Column id="experience" fillWidth gap="24">
          <Column gap="8">
            <Text variant="code-default-xs" onBackground="brand-weak">
              02 / EXPERIENCE
            </Text>
            <Heading as="h2" variant="display-strong-xs">
              Industry &amp; Research Experience
            </Heading>
          </Column>

          <Column gap="16" fillWidth>
            {experience.map((item) => (
              <Card
                key={`${item.company}-${item.period}`}
                padding="24"
                radius="l"
                direction="column"
                gap="16"
                border="neutral-alpha-medium"
                background="surface"
                fillWidth
              >
                <Row horizontal="between" vertical="center" wrap gap="12">
                  <Column gap="4">
                    <Row gap="8" vertical="center" wrap>
                      <Icon
                        name="briefcase"
                        size="s"
                        onBackground="brand-weak"
                      />
                      <Heading as="h3" variant="heading-strong-m">
                        {item.company}
                      </Heading>
                    </Row>
                    <Text variant="label-default-m" onBackground="brand-weak">
                      {item.role}
                    </Text>
                  </Column>
                  <Column align="right" gap="4">
                    <Tag size="s" scheme="neutral">
                      {item.period}
                    </Tag>
                    <Text variant="label-default-xs" onBackground="neutral-weak">
                      {item.location}
                    </Text>
                  </Column>
                </Row>

                {"metrics" in item && item.metrics && (
                  <Row gap="8" wrap>
                    {item.metrics.map((m) => (
                      <Badge
                        key={m.label}
                        textVariant="code-default-xs"
                        border="brand-alpha-medium"
                        onBackground="brand-weak"
                        fitWidth
                      >
                        {m.value} {m.label}
                      </Badge>
                    ))}
                  </Row>
                )}

                <Column gap="8">
                  {item.bullets.map((bullet) => (
                    <Row key={bullet} gap="8" vertical="start">
                      <Text
                        variant="body-default-s"
                        onBackground="brand-weak"
                      >
                        •
                      </Text>
                      <Text
                        variant="body-default-s"
                        onBackground="neutral-weak"
                      >
                        {bullet}
                      </Text>
                    </Row>
                  ))}
                </Column>
              </Card>
            ))}
          </Column>
        </Column>

        {/* Featured Projects Section */}
        <Column id="projects" fillWidth gap="24">
          <Column gap="8">
            <Text variant="code-default-xs" onBackground="brand-weak">
              03 / FEATURED PROJECTS
            </Text>
            <Heading as="h2" variant="display-strong-xs">
              Applied AI, Computer Vision &amp; MLOps
            </Heading>
          </Column>

          <Column gap="20" fillWidth>
            {projects.map((project) => (
              <Card
                key={project.title}
                padding="24"
                radius="l"
                direction="column"
                gap="20"
                border="neutral-alpha-medium"
                background="surface"
                fillWidth
              >
                <Row horizontal="between" vertical="center" wrap gap="12">
                  <Column gap="4">
                    <Heading as="h3" variant="heading-strong-m">
                      {project.title}
                    </Heading>
                    <Text variant="label-default-s" onBackground="neutral-weak">
                      {project.role}
                    </Text>
                  </Column>
                  <Tag size="s" scheme="neutral">
                    {project.period}
                  </Tag>
                </Row>

                {project.image && (
                  <Media
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    aspectRatio="16 / 9"
                    objectFit={project.imageFit}
                    radius="m"
                    border="neutral-alpha-medium"
                    style={
                      project.imageFit === "contain"
                        ? { background: "#ffffff" }
                        : undefined
                    }
                    enlarge
                    sizes="(max-width: 768px) 100vw, 800px"
                  />
                )}

                <Grid columns="3" s={{ columns: 1 }} gap="12" fillWidth>
                  {project.metrics.map((stat) => (
                    <Card
                      key={stat.label}
                      padding="16"
                      radius="m"
                      direction="column"
                      gap="4"
                      border="brand-alpha-weak"
                      background="neutral-alpha-weak"
                    >
                      <Heading
                        variant="heading-strong-l"
                        onBackground="brand-weak"
                      >
                        {stat.value}
                      </Heading>
                      <Text
                        variant="label-default-xs"
                        onBackground="neutral-weak"
                      >
                        {stat.label}
                      </Text>
                    </Card>
                  ))}
                </Grid>

                <Text variant="body-default-m" onBackground="neutral-medium">
                  {project.description}
                </Text>

                <Column gap="8">
                  {project.bullets.map((bullet) => (
                    <Row key={bullet} gap="8" vertical="start">
                      <Text
                        variant="body-default-s"
                        onBackground="brand-weak"
                      >
                        •
                      </Text>
                      <Text
                        variant="body-default-s"
                        onBackground="neutral-weak"
                      >
                        {bullet}
                      </Text>
                    </Row>
                  ))}
                </Column>

                <Row horizontal="between" vertical="center" wrap gap="12">
                  <Row gap="8" wrap>
                    {project.tags.map((tag) => (
                      <Tag key={tag} size="s" scheme="neutral">
                        {tag}
                      </Tag>
                    ))}
                  </Row>

                  <Row gap="8">
                    {project.github && (
                      <Button
                        href={project.github}
                        variant="secondary"
                        size="s"
                        prefixIcon="github"
                      >
                        GitHub
                      </Button>
                    )}
                    {project.demo && (
                      <Button
                        href={project.demo}
                        variant="primary"
                        size="s"
                        suffixIcon="external"
                      >
                        Live Demo
                      </Button>
                    )}
                  </Row>
                </Row>
              </Card>
            ))}
          </Column>
        </Column>

        {/* Education & Honors Section */}
        <Column id="education" fillWidth gap="24">
          <Column gap="8">
            <Text variant="code-default-xs" onBackground="brand-weak">
              04 / EDUCATION &amp; HONORS
            </Text>
            <Heading as="h2" variant="display-strong-xs">
              Academic Background
            </Heading>
          </Column>

          <Card
            padding="24"
            radius="l"
            direction="column"
            gap="16"
            border="neutral-alpha-medium"
            background="surface"
            fillWidth
          >
            <Row horizontal="between" vertical="center" wrap gap="12">
              <Column gap="4">
                <Row gap="8" vertical="center">
                  <Icon name="academic" size="s" onBackground="brand-weak" />
                  <Heading as="h3" variant="heading-strong-m">
                    {education.school}
                  </Heading>
                </Row>
                <Text variant="label-default-m" onBackground="neutral-medium">
                  {education.degree}
                </Text>
              </Column>
              <Column align="right" gap="4">
                <Tag size="s" scheme="neutral">
                  {education.period}
                </Tag>
                <Text variant="label-default-xs" onBackground="neutral-weak">
                  {education.location}
                </Text>
              </Column>
            </Row>

            <Line background="neutral-alpha-weak" />

            <Column gap="8">
              {education.honors.map((honor) => (
                <Row key={honor} gap="8" vertical="center">
                  <Icon name="trophy" size="s" onBackground="brand-weak" />
                  <Text variant="body-default-m" onBackground="neutral-strong">
                    {honor}
                  </Text>
                </Row>
              ))}
            </Column>
          </Card>
        </Column>

        {/* Contact Section */}
        <Column id="contact" fillWidth gap="24">
          <Card
            padding="32"
            radius="l"
            direction="column"
            horizontal="center"
            align="center"
            gap="20"
            border="brand-alpha-medium"
            background="surface"
            fillWidth
          >
            <Text variant="code-default-xs" onBackground="brand-weak">
              05 / CONTACT
            </Text>
            <Heading as="h2" variant="display-strong-xs" wrap="balance">
              Let&apos;s build production AI together
            </Heading>
            <Column maxWidth="xs" horizontal="center">
              <Text
                variant="body-default-m"
                onBackground="neutral-weak"
                wrap="balance"
              >
                Open to AI / Machine Learning Engineer roles, Computer Vision
                projects, and research collaborations.
              </Text>
            </Column>
            <Row gap="12" wrap horizontal="center" marginTop="8">
              <Button
                href={`mailto:${person.email}`}
                variant="primary"
                size="m"
                prefixIcon="email"
              >
                {person.email}
              </Button>
              <Button
                href={person.linkedin}
                variant="secondary"
                size="m"
                prefixIcon="linkedin"
              >
                LinkedIn
              </Button>
              <Button
                href={person.github}
                variant="secondary"
                size="m"
                prefixIcon="github"
              >
                GitHub
              </Button>
              <Button
                href={`tel:${person.phone.replace(/[^+\d]/g, "")}`}
                variant="tertiary"
                size="m"
                prefixIcon="phone"
              >
                {person.phone}
              </Button>
            </Row>
          </Card>
        </Column>

        {/* Footer */}
        <Column fillWidth gap="16" paddingBottom="24">
          <Line background="neutral-alpha-weak" />
          <Row horizontal="between" vertical="center" wrap gap="12">
            <Text variant="body-default-xs" onBackground="neutral-weak">
              © {new Date().getFullYear()} {person.name}. All rights reserved.
            </Text>
            <Text variant="body-default-xs" onBackground="neutral-weak">
              Built with Next.js &amp; Once UI
            </Text>
          </Row>
        </Column>
      </Column>

      <ScrollToTop />
    </Column>
  );
}
