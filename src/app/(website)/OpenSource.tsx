import { Column, Row } from '@umami/react-zen';
import GitHubStats from '@/app/(website)/GitHubStats';
import TextBlock from '@/components/TextBlock';
import LinkButton from '@/components/LinkButton';
import { GITHUB_URL } from '@/lib/constants';

export default function OpenSource() {
  return (
    <Column gap="6">
      <TextBlock size="lg" align="center">
        <header>Innovation</header>
        <h2>Powered by excellence</h2>
        <p>
          Oravo is proudly free forever. Our dedicated team continuously improves the platform,
          ensuring it remains transparent, secure, and constantly evolving to meet your needs.
        </p>
      </TextBlock>
      <Row alignItems="center" justifyContent="center" gap="3">
        <LinkButton href="/support" variant="outline">
          Get Support
        </LinkButton>
        <LinkButton href="/features" variant="outline">
          Explore Features
        </LinkButton>
      </Row>
      <GitHubStats />
    </Column>
  );
}
