import {
  Card,
  Heading,
  Text,
  Callout,
  CalloutHeading,
  CalloutText,
  Box
} from '@twilio-paste/core';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <Card>
      <Heading as="h2" variant="heading20" marginBottom="space70">
        Welcome, {user?.username}!
      </Heading>

      <Callout variant="success" marginBottom="space60">
        <CalloutHeading as="h3">Phone Verified</CalloutHeading>
        <CalloutText>
          Your phone number has been successfully verified.
        </CalloutText>
      </Callout>

      <Box backgroundColor="colorBackgroundWeak" padding="space60" borderRadius="borderRadius20">
        <Text as="p" fontWeight="fontWeightSemibold" marginBottom="space30">
          Account Details
        </Text>
        <Text as="p" color="colorTextWeak">
          Username: {user?.username}
        </Text>
        <Text as="p" color="colorTextWeak">
          Phone: {user?.phoneNumber}
        </Text>
        <Text as="p" color="colorTextWeak">
          Status: Verified
        </Text>
      </Box>
    </Card>
  );
}
