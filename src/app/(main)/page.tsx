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
  const { person, skills, projects, experience } = portfolio;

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
          paddingTop="40"
          paddingBottom="24"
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
              Xem dự án
            </Button>
            <Button
              href="#contact"
              variant="secondary"
              size="m"
              prefixIcon="email"
            >
              Liên hệ
            </Button>
            <Button
              href={person.github}
              variant="tertiary"
              size="m"
              prefixIcon="github"
            >
              GitHub
            </Button>
          </Row>
        </Column>

        {/* About & Skills Section */}
        <Column id="about" fillWidth gap="24">
          <Column gap="8">
            <Text variant="code-default-xs" onBackground="brand-weak">
              01 / GIỚI THIỆU
            </Text>
            <Heading as="h2" variant="display-strong-xs">
              Về mình & Công nghệ
            </Heading>
          </Column>

          <Grid columns="2" s={{ columns: 1 }} gap="16" fillWidth>
            <Card
              padding="24"
              radius="l"
              direction="column"
              gap="16"
              border="neutral-alpha-medium"
              background="surface"
            >
              <Row gap="8" vertical="center">
                <Icon name="sparkles" size="s" onBackground="brand-weak" />
                <Heading as="h3" variant="heading-strong-s">
                  Đôi nét về bản thân
                </Heading>
              </Row>
              <Text variant="body-default-m" onBackground="neutral-weak">
                {person.about}
              </Text>
              <Row gap="8" vertical="center" marginTop="8">
                <Icon name="location" size="xs" onBackground="neutral-weak" />
                <Text variant="label-default-s" onBackground="neutral-weak">
                  {person.location}
                </Text>
              </Row>
            </Card>

            <Card
              padding="24"
              radius="l"
              direction="column"
              gap="20"
              border="neutral-alpha-medium"
              background="surface"
            >
              <Row gap="8" vertical="center">
                <Icon name="code" size="s" onBackground="brand-weak" />
                <Heading as="h3" variant="heading-strong-s">
                  Tech Stack
                </Heading>
              </Row>

              <Column gap="16">
                {skills.map((group) => (
                  <Column key={group.category} gap="8">
                    <Text variant="label-strong-xs" onBackground="neutral-weak">
                      {group.category}
                    </Text>
                    <Row gap="8" wrap>
                      {group.items.map((skill) => (
                        <Tag key={skill} size="s" scheme="neutral">
                          {skill}
                        </Tag>
                      ))}
                    </Row>
                  </Column>
                ))}
              </Column>
            </Card>
          </Grid>
        </Column>

        {/* Projects Section */}
        <Column id="projects" fillWidth gap="24">
          <Column gap="8">
            <Text variant="code-default-xs" onBackground="brand-weak">
              02 / DỰ ÁN NỔI BẬT
            </Text>
            <Heading as="h2" variant="display-strong-xs">
              Một số sản phẩm đã thực hiện
            </Heading>
          </Column>

          <Grid columns="3" m={{ columns: 2 }} s={{ columns: 1 }} gap="16" fillWidth>
            {projects.map((project) => (
              <Card
                key={project.title}
                padding="24"
                radius="l"
                direction="column"
                vertical="between"
                gap="20"
                border="neutral-alpha-medium"
                background="surface"
              >
                <Column gap="12">
                  <Row horizontal="between" vertical="center" gap="8">
                    <Heading as="h3" variant="heading-strong-s">
                      {project.title}
                    </Heading>
                    <Text variant="code-default-xs" onBackground="neutral-weak">
                      {project.period}
                    </Text>
                  </Row>
                  <Text variant="body-default-s" onBackground="neutral-weak">
                    {project.description}
                  </Text>
                </Column>

                <Column gap="16">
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
                        Code
                      </Button>
                    )}
                    {project.demo && project.demo !== "#" && (
                      <Button
                        href={project.demo}
                        variant="tertiary"
                        size="s"
                        suffixIcon="external"
                      >
                        Demo
                      </Button>
                    )}
                  </Row>
                </Column>
              </Card>
            ))}
          </Grid>
        </Column>

        {/* Experience Section */}
        <Column id="experience" fillWidth gap="24">
          <Column gap="8">
            <Text variant="code-default-xs" onBackground="brand-weak">
              03 / KINH NGHIỆM & HỌC VẤN
            </Text>
            <Heading as="h2" variant="display-strong-xs">
              Hành trình phát triển
            </Heading>
          </Column>

          <Column gap="16" fillWidth>
            {experience.map((item) => (
              <Card
                key={`${item.role}-${item.period}`}
                padding="24"
                radius="l"
                direction="column"
                gap="12"
                border="neutral-alpha-medium"
                background="surface"
                fillWidth
              >
                <Row horizontal="between" vertical="center" wrap gap="8">
                  <Row gap="8" vertical="center">
                    <Icon name="briefcase" size="s" onBackground="brand-weak" />
                    <Heading as="h3" variant="heading-strong-s">
                      {item.role}
                    </Heading>
                    <Text variant="body-default-s" onBackground="neutral-weak">
                      · {item.company}
                    </Text>
                  </Row>
                  <Tag size="s" scheme="neutral">
                    {item.period}
                  </Tag>
                </Row>
                <Text variant="body-default-m" onBackground="neutral-weak">
                  {item.summary}
                </Text>
              </Card>
            ))}
          </Column>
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
              04 / LIÊN HỆ
            </Text>
            <Heading as="h2" variant="display-strong-xs" wrap="balance">
              Cùng nhau tạo nên sản phẩm tuyệt vời
            </Heading>
            <Column maxWidth="xs" horizontal="center">
              <Text
                variant="body-default-m"
                onBackground="neutral-weak"
                wrap="balance"
              >
                Nếu bạn có dự án thú vị, cơ hội hợp tác hoặc chỉ muốn kết nối, đừng ngại gửi email cho mình nhé.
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
                href={person.github}
                variant="secondary"
                size="m"
                prefixIcon="github"
              >
                GitHub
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
              Built with Next.js & Once UI
            </Text>
          </Row>
        </Column>
      </Column>

      <ScrollToTop />
    </Column>
  );
}
