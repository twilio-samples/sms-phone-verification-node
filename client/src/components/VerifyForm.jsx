import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  Heading,
  Label,
  Input,
  Button,
  Alert,
  Text,
  Stack,
  Callout,
  CalloutHeading,
  CalloutText
} from '@twilio-paste/core';
import { useAuth } from '../context/AuthContext';

export default function VerifyForm() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [codeSent, setCodeSent] = useState(false);

  const { user, sendCode, verifyCode } = useAuth();
  const navigate = useNavigate();

  const maskPhone = (phone) => {
    if (!phone || phone.length < 4) return phone;
    return phone.slice(0, -4).replace(/./g, '*') + phone.slice(-4);
  };

  const handleSendCode = async () => {
    setError('');
    setSuccess('');
    setIsSending(true);

    try {
      await sendCode();
      setCodeSent(true);
      setSuccess('Verification code sent to your phone');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSending(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');
    setIsVerifying(true);

    try {
      await verifyCode(code);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <Card>
      <Heading as="h2" variant="heading20" marginBottom="space70">
        Verify Your Phone
      </Heading>

      <Callout variant="neutral" marginBottom="space60">
        <CalloutHeading as="h3">Phone Number</CalloutHeading>
        <CalloutText>
          We'll send a verification code to {maskPhone(user?.phoneNumber)}
        </CalloutText>
      </Callout>

      {error && (
        <Alert variant="error" marginBottom="space60">
          {error}
        </Alert>
      )}

      {success && (
        <Alert variant="neutral" marginBottom="space60">
          {success}
        </Alert>
      )}

      <Stack orientation="vertical" spacing="space60">
        <Button
          variant="secondary"
          onClick={handleSendCode}
          loading={isSending}
          fullWidth
        >
          {codeSent ? 'Resend Code' : 'Send Verification Code'}
        </Button>

        {codeSent && (
          <form onSubmit={handleVerify}>
            <Box marginBottom="space60">
              <Label htmlFor="code" required>Verification Code</Label>
              <Input
                id="code"
                type="text"
                placeholder="123456"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
                maxLength={6}
              />
            </Box>

            <Button variant="primary" type="submit" fullWidth loading={isVerifying}>
              Verify Code
            </Button>
          </form>
        )}
      </Stack>
    </Card>
  );
}
