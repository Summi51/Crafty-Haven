import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Link,
  SimpleGrid,
  Text,
  Textarea,
  useToast,
  VStack,
} from "@chakra-ui/react";
import React, { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { FaEnvelope, FaQuestionCircle, FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = "919876543210";
const SUPPORT_EMAIL = "hello@craftyhaven.com";

const Contact = () => {
  const toast = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Crafty Haven support from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} <${form.email}>`);
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
    toast({
      duration: 3500,
      position: "top-right",
      render: () => (
        <Box color="white" p={4} bg="#7F508B" borderRadius="md" boxShadow="xl">
          <Text fontWeight="bold">Message ready</Text>
          <Text fontSize="sm" mt={1}>Your email app will open so you can send it to us.</Text>
        </Box>
      ),
    });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Box minH="70vh" backgroundImage="linear-gradient(pink, #FFEBFF, white)" pb={16}>
      <Box maxW="1100px" mx="auto" px={{ base: 4, md: 8 }} pt={{ base: 8, md: 12 }}>
        <Text
          color="#7F508B"
          fontFamily="Tangerine, cursive"
          textDecoration="underline double 1px"
          fontStyle="italic"
          fontSize={{ base: "36px", md: "56px" }}
          fontWeight="bold"
          textAlign="center"
        >
          Contact us
        </Text>
        <Text mt={3} mb={10} textAlign="center" color="#7F508B" maxW="640px" mx="auto">
          Questions about an order, a blog, or a handmade piece? Reach us on WhatsApp, email, or the form below.
        </Text>

        <SimpleGrid columns={{ base: 1, md: 3 }} gap={5} mb={10}>
          <Box bg="white" p={6} borderRadius="xl" boxShadow="md" textAlign="center">
            <Flex justify="center" color="#25D366" mb={3}><FaWhatsapp size={28} /></Flex>
            <Heading size="sm" color="#7F508B" mb={2}>WhatsApp</Heading>
            <Text fontSize="sm" color="#434343" mb={4}>+91 98765 43210</Text>
            <Button
              as={Link}
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Crafty Haven, I need help.")}`}
              isExternal
              bg="#25D366"
              color="white"
              size="sm"
              _hover={{ bg: "#1EBE57", textDecoration: "none" }}
            >
              Chat on WhatsApp
            </Button>
          </Box>
          <Box bg="white" p={6} borderRadius="xl" boxShadow="md" textAlign="center">
            <Flex justify="center" color="#8C67E6" mb={3}><FaEnvelope size={26} /></Flex>
            <Heading size="sm" color="#7F508B" mb={2}>Email</Heading>
            <Text fontSize="sm" color="#434343" mb={4}>{SUPPORT_EMAIL}</Text>
            <Button
              as={Link}
              href={`mailto:${SUPPORT_EMAIL}`}
              bg="#8C67E6"
              color="white"
              size="sm"
              _hover={{ bg: "#7F508B", textDecoration: "none" }}
            >
              Send email
            </Button>
          </Box>
          <Box bg="white" p={6} borderRadius="xl" boxShadow="md" textAlign="center">
            <Flex justify="center" color="#8C67E6" mb={3}><FaQuestionCircle size={26} /></Flex>
            <Heading size="sm" color="#7F508B" mb={2}>FAQ</Heading>
            <Text fontSize="sm" color="#434343" mb={4}>Orders, shipping and login help.</Text>
            <Button as={RouterLink} to="/faq" variant="outline" borderColor="#8C67E6" color="#7F508B" size="sm">
              View FAQ
            </Button>
          </Box>
        </SimpleGrid>

        <Box bg="whiteAlpha.800" borderRadius="2xl" p={{ base: 5, md: 8 }} boxShadow="lg" maxW="720px" mx="auto">
          <Heading size="md" color="#7F508B" mb={6} textAlign="center">
            Send us a message
          </Heading>
          <form onSubmit={handleSubmit}>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel color="#7F508B">Name</FormLabel>
                <Input name="name" value={form.name} onChange={handleChange} bg="white" focusBorderColor="#8C67E6" />
              </FormControl>
              <FormControl isRequired>
                <FormLabel color="#7F508B">Email</FormLabel>
                <Input type="email" name="email" value={form.email} onChange={handleChange} bg="white" focusBorderColor="#8C67E6" />
              </FormControl>
              <FormControl isRequired>
                <FormLabel color="#7F508B">Message</FormLabel>
                <Textarea name="message" value={form.message} onChange={handleChange} rows={5} bg="white" focusBorderColor="#8C67E6" />
              </FormControl>
              <Button type="submit" w="full" bg="#8C67E6" color="white" _hover={{ bg: "#7F508B" }}>
                Send message
              </Button>
            </VStack>
          </form>
        </Box>
      </Box>
    </Box>
  );
};

export default Contact;
