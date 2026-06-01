import { Box, Heading, Button, Text } from '@twilio-paste/core';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <Box minHeight="100vh" display="flex" flexDirection="column">
      <Box
        as="header"
        backgroundColor="colorBackgroundPrimaryWeakest"
        paddingY="space50"
        paddingX="space70"
      >
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          maxWidth="1200px"
          marginX="auto"
        >
          <Link to="/" style={{ textDecoration: 'none' }}>
            <Heading as="h1" variant="heading30" marginBottom="space0">
              Twilio Verify
            </Heading>
          </Link>

          <Box display="flex" alignItems="center" columnGap="space60">
            {user ? (
              <>
                <Text as="span" color="colorTextWeak">
                  {user.username}
                </Text>
                <Button variant="secondary" size="small" onClick={logout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button variant="secondary" size="small" onClick={() => navigate('/login')}>
                  Login
                </Button>
                <Button variant="primary" size="small" onClick={() => navigate('/register')}>
                  Register
                </Button>
              </>
            )}
          </Box>
        </Box>
      </Box>

      <Box
        as="main"
        flex="1"
        paddingY="space100"
        paddingX="space70"
      >
        <Box maxWidth="500px" marginX="auto">
          {children}
        </Box>
      </Box>

      <Box
        as="footer"
        backgroundColor="colorBackgroundWeak"
        paddingY="space50"
        paddingX="space70"
        textAlign="center"
      >
        <Text as="p" color="colorTextWeak" fontSize="fontSize20">
          Powered by Twilio Verify API
        </Text>
      </Box>
    </Box>
  );
}
