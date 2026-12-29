"use client";

import { Button, Flex, Row, Text, ThemeSwitcher } from "@once-ui-system/core";
import { portfolio } from "@/resources/portfolio";

export function Navbar() {
  return (
    <Flex
      as="header"
      fillWidth
      horizontal="center"
      position="sticky"
      top="0"
      zIndex={9}
      paddingY="16"
      paddingX="16"
    >
      <Row
        fillWidth
        maxWidth="m"
        horizontal="between"
        vertical="center"
        paddingY="8"
        paddingX="16"
        radius="full"
        background="surface"
        border="neutral-alpha-medium"
        shadow="m"
        gap="16"
      >
        <Button href="#" variant="tertiary" size="s" weight="strong">
          <Text variant="label-strong-s">{portfolio.person.shortName}</Text>
        </Button>

        <Row gap="4" vertical="center" s={{ hide: true }}>
          {portfolio.nav.map((item) => (
            <Button
              key={item.href}
              href={item.href}
              variant="tertiary"
              size="s"
              label={item.label}
            />
          ))}
        </Row>

        <Row gap="8" vertical="center">
          <ThemeSwitcher />
        </Row>
      </Row>
    </Flex>
  );
}
