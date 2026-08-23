import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { ViewIcon, ViewOffIcon } from "@chakra-ui/icons";
import {
  Box,
  Flex,
  Heading,
  FormControl,
  Input,
  Button,
  Text,
  Link,
  VStack,
  HStack,
  Image,
  InputGroup,
  InputRightElement,
  IconButton,
  Checkbox,
  useToast
} from "@chakra-ui/react";
import logoImage from "../../Image/CraftyHaven.png";
import { useCart } from "../../components/Context/CartContext";

// Custom SVG Icons matching the glassmorphic design
const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const toast = useToast();
  const { loadCart } = useCart();

  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail");
    if (savedEmail) {
      setFormData((prev) => ({ ...prev, email: savedEmail }));
      setRememberMe(true);
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:8080/api/auth/login", {
        email: formData.email,
        password: formData.password,
      });
      localStorage.setItem("token", response.data.token);
      if (response.data.user) {
        localStorage.setItem("user", JSON.stringify(response.data.user));
      }
      if (rememberMe) {
        localStorage.setItem("rememberedEmail", formData.email);
      } else {
        localStorage.removeItem("rememberedEmail");
      }
      window.dispatchEvent(new Event("auth-changed"));
      await loadCart();
      setMessage("Login successful!");
      const userName = response.data.user?.name;
      toast({
        duration: 3500,
        position: "top-right",
        isClosable: true,
        render: () => (
          <Box color="white" p={4} bg="#7F508B" borderRadius="md" boxShadow="xl">
            <Text fontWeight="bold" fontSize="md">Login successful</Text>
            <Text fontSize="sm" mt={1}>
              {userName ? `Welcome back, ${userName}.` : "You are now signed in."}
            </Text>
          </Box>
        ),
      });
      navigate(response.data.user?.role === "admin" ? "/admin" : "/");
    } catch (error) {
      const errorMsg = error.response?.data?.msg || "Login failed!";
      setMessage(errorMsg);
      toast({
        duration: 3500,
        position: "top-right",
        isClosable: true,
        render: () => (
          <Box color="white" p={4} bg="#C53030" borderRadius="md" boxShadow="xl">
            <Text fontWeight="bold" fontSize="md">Login failed</Text>
            <Text fontSize="sm" mt={1}>{errorMsg}</Text>
          </Box>
        ),
      });
    }
  };

  return (
    <Flex
      minH="100vh"
      align="center"
      justify="center"
      backgroundImage="linear-gradient(pink, #9797ED)"
      p={6}
    >
      <Box
        w="full"
        maxW="420px"
        bg="whiteAlpha.600"
        backdropFilter="blur(16px)"
        border="1px solid"
        borderColor="whiteAlpha.500"
        borderRadius="2xl"
        p={{ base: 8, md: 10 }}
        boxShadow="2xl"
        textAlign="center"
      >
        <Image 
          src={logoImage} 
          alt="Crafty Heaven Logo" 
          mx="auto" 
          mb={4} 
          maxH="70px" 
          objectFit="contain" 
        />
        
        <Heading mb={8} color="#7F508B" fontSize="3xl" fontWeight="black" letterSpacing="tight">
          Login
        </Heading>

        <form onSubmit={handleSubmit}>
          <VStack spacing={5}>
            <FormControl isRequired>
              <InputGroup>
                <Input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  borderRadius="full"
                  bg="whiteAlpha.700"
                  border="1px solid"
                  borderColor="whiteAlpha.500"
                  color="#7F508B"
                  _placeholder={{ color: "#7F508B", opacity: 0.7 }}
                  _hover={{ borderColor: "#7F508B" }}
                  _focus={{ borderColor: "#7F508B", boxShadow: "0 0 0 1px #7F508B", bg: "whiteAlpha.600" }}
                  py={6}
                  px={6}
                  fontWeight="medium"
                />
                <InputRightElement h="100%" pr={4} color="#7F508B">
                  <MailIcon />
                </InputRightElement>
              </InputGroup>
            </FormControl>

            <FormControl isRequired>
              <InputGroup>
                <Input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  borderRadius="full"
                  bg="whiteAlpha.700"
                  border="1px solid"
                  borderColor="whiteAlpha.500"
                  color="#7F508B"
                  _placeholder={{ color: "#7F508B", opacity: 0.7 }}
                  _hover={{ borderColor: "#7F508B" }}
                  _focus={{ borderColor: "#7F508B", boxShadow: "0 0 0 1px #7F508B", bg: "whiteAlpha.600" }}
                  py={6}
                  px={6}
                  pr={12}
                  fontWeight="medium"
                />
                <InputRightElement h="100%" pr={3} color="#7F508B">
                  <IconButton
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    icon={showPassword ? <ViewOffIcon /> : <ViewIcon />}
                    variant="ghost"
                    size="sm"
                    color="#7F508B"
                    _hover={{ bg: "whiteAlpha.500" }}
                    onClick={() => setShowPassword((prev) => !prev)}
                  />
                </InputRightElement>
              </InputGroup>
            </FormControl>

            <HStack w="full" justify="space-between" fontSize="sm" color="#7F508B" pt={2}>
              <Checkbox
                isChecked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                colorScheme="purple"
                borderColor="#7F508B"
                sx={{ '.chakra-checkbox__control': { borderColor: '#7F508B', bg: 'whiteAlpha.400' } }}
                fontWeight="medium"
              >
                Remember me
              </Checkbox>
              <Link fontWeight="bold" _hover={{ textDecoration: "underline" }}>Forgot password?</Link>
            </HStack>

            {message && (
              <Text color={message === "Login successful!" ? "green.600" : "red.500"} fontSize="sm" fontWeight="bold">
                {message}
              </Text>
            )}

            <Button
              type="submit"
              w="full"
              backgroundColor="white"
              color="#7F508B"
              borderRadius="full"
              py={7}
              mt={6}
              fontSize="lg"
              fontWeight="extrabold"
              _hover={{ bg: "gray.100", transform: "translateY(-2px)", boxShadow: "xl" }}
              _active={{ transform: "translateY(0)" }}
              transition="all 0.2s"
            >
              Login
            </Button>
          </VStack>
        </form>

        <Text mt={8} fontSize="sm" color="#7F508B" fontWeight="medium">
          Don't have an account?{" "}
          <Link as={RouterLink} to="/signup" fontWeight="extrabold" _hover={{ textDecoration: "underline" }}>
            Register
          </Link>
        </Text>
      </Box>
    </Flex>
  );
};

export default Login;
