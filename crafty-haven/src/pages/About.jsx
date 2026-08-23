import {
  Box,
  Button,
  Flex,
  Heading,
  Image,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";
import React from "react";
import { Link as RouterLink } from "react-router-dom";

const values = [
  {
    title: "Handmade first",
    text: "Every piece on Crafty Haven is made by real artists — pottery, painting, fiber and paper crafts.",
  },
  {
    title: "Learn & create",
    text: "Our craft and drawing blogs share tutorials so anyone can start making at home.",
  },
  {
    title: "Support makers",
    text: "When you shop here, you support independent artists and small studios.",
  },
];

const About = () => {
  return (
    <Box
      minH="70vh"
      backgroundImage="linear-gradient(pink, #FFEBFF, white)"
      pb={16}
    >
      <Box
        maxW="1100px"
        mx="auto"
        px={{ base: 4, md: 8 }}
        pt={{ base: 8, md: 12 }}
      >
        <Text
          color="#7F508B"
          fontFamily="Tangerine, cursive"
          textDecoration="underline double 1px"
          fontStyle="italic"
          fontSize={{ base: "36px", md: "56px" }}
          fontWeight="bold"
          textAlign="center"
        >
          About Crafty Haven
        </Text>
        <Text
          mt={3}
          mb={10}
          textAlign="center"
          color="#7F508B"
          fontSize={{ base: "md", md: "lg" }}
          maxW="700px"
          mx="auto"
        >
          Where handmade art meets everyday life. We bring crafts, drawings and
          artist stories together in one colorful home.
        </Text>

        <Flex
          direction={{ base: "column", md: "row" }}
          gap={8}
          align="center"
          bg="whiteAlpha.700"
          borderRadius="2xl"
          p={{ base: 5, md: 8 }}
          boxShadow="lg"
        >
          <Image
            src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=80"
            alt="Handmade crafts"
            w={{ base: "100%", md: "46%" }}
            h={{ base: "220px", md: "320px" }}
            objectFit="cover"
            borderRadius="xl"
          />
          <Box flex="1" textAlign="left">
            <Heading size="lg" color="#7F508B" mb={4}>
              Our story
            </Heading>
            <Text color="#434343" lineHeight="1.8" mb={3}>
              Crafty Haven started as a small studio idea: give artists a
              beautiful place to share work, and give shoppers a place to find
              original handmade pieces.
            </Text>
            <Text color="#434343" lineHeight="1.8">
              Today we host craft blogs, drawing lessons, and a shop of
              paintings, pottery, textiles and more — all with the same warm
              purple-pink spirit you see across the site.
            </Text>
          </Box>
        </Flex>

        <SimpleGrid columns={{ base: 1, md: 3 }} gap={6} mt={10}>
          {values.map((item) => (
            <Box
              key={item.title}
              bg="white"
              borderRadius="xl"
              p={6}
              boxShadow="md"
              border="1px solid"
              borderColor="purple.100"
            >
              <Heading size="md" color="#8C67E6" mb={3}>
                {item.title}
              </Heading>
              <Text color="#434343">{item.text}</Text>
            </Box>
          ))}
        </SimpleGrid>

        <Flex justify="center" gap={4} mt={12} wrap="wrap">
          <Button
            as={RouterLink}
            to="/product"
            bg="#8C67E6"
            color="white"
            _hover={{ bg: "#7F508B" }}
          >
            Shop handmade
          </Button>
          <Button as={RouterLink} to="/contact" variant="outline" color="#7F508B" borderColor="#7F508B">
            Talk to us
          </Button>
        </Flex>
      </Box>
    </Box>
  );
};

export default About;
