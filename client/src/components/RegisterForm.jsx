import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  Heading,
  Label,
  Input,
  Button,
  HelpText,
  Alert
} from '@twilio-paste/core';
import { useAuth } from '../context/AuthContext';
import PhoneInput from './PhoneInput';

export default function RegisterForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);
    try {
      await register(username, password, phoneNumber);
      navigate('/verify');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <Heading as="h2" variant="heading20" marginBottom="space70">
        Create Account
      </Heading>

      {error && (
        <Alert variant="error" marginBottom="space60">
          {error}
        </Alert>
      )}

      <form onSubmit={handleSubmit}>
        <Box marginBottom="space60">
          <Label htmlFor="username" required>Username</Label>
          <Input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </Box>

        <Box marginBottom="space60">
          <Label htmlFor="password" required>Password</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Box>

        <Box marginBottom="space60">
          <Label htmlFor="confirmPassword" required>Confirm Password</Label>
          <Input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </Box>

        <Box marginBottom="space60">
          <Label htmlFor="phoneNumber" required>Phone Number</Label>
          <PhoneInput
            id="phoneNumber"
            onChange={setPhoneNumber}
            required
          />
          <HelpText>Select your country and enter your phone number</HelpText>
        </Box>

        <Button variant="primary" type="submit" fullWidth loading={isLoading}>
          Register
        </Button>
      </form>
    </Card>
  );
}
