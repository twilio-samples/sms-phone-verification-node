import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Card,
  Heading,
  Label,
  Input,
  Button,
  Alert,
  Anchor,
  Text
} from '@twilio-paste/core';
import { useAuth } from '../context/AuthContext';

export default function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const data = await login(username, password);
      if (data.user.verified) {
        navigate('/');
      } else {
        navigate('/verify');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <Heading as="h2" variant="heading20" marginBottom="space70">
        Sign In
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

        <Button variant="primary" type="submit" fullWidth loading={isLoading}>
          Sign In
        </Button>
      </form>

      <Box marginTop="space60" textAlign="center">
        <Text as="p">
          Don't have an account?{' '}
          <Link to="/register">
            <Anchor as="span">Register</Anchor>
          </Link>
        </Text>
      </Box>
    </Card>
  );
}
