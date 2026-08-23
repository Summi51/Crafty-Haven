import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Box,
  Button,
  Text,
} from "@chakra-ui/react";
import React from "react";
import { Link as RouterLink } from "react-router-dom";

const faqs = [
  {
    q: "How do I place an order?",
    a: "Browse Buy Products Online, add items to your cart, then checkout. You need to login first so we can save your order.",
  },
  {
    q: "Do I need an account to shop?",
    a: "Yes. Register a free account, login, then your cart and orders stay saved to your profile.",
  },
  {
    q: "How long does shipping take?",
    a: "Handmade pieces usually ship in 3–7 working days. You can track status anytime on the Orders page.",
  },
  {
    q: "Can I return a product?",
    a: "If an item arrives damaged or is not as described, email hello@craftyhaven.com within 7 days and we will help with a replacement or refund.",
  },
  {
    q: "Are the crafts handmade?",
    a: "Yes. Paintings, pottery, textiles and drawing pieces are made by independent artists featured on our blogs.",
  },
  {
    q: "How do I contact support?",
    a: "Use WhatsApp or email on the Contact page, or send the support form. We reply during 10am–7pm IST.",
  },
];

const FAQ = () => {
  return (
    <Box minH="70vh" backgroundImage="linear-gradient(pink, #FFEBFF, white)" pb={16}>
      <Box maxW="800px" mx="auto" px={{ base: 4, md: 8 }} pt={{ base: 8, md: 12 }}>
        <Text
          color="#7F508B"
          fontFamily="Tangerine, cursive"
          textDecoration="underline double 1px"
          fontStyle="italic"
          fontSize={{ base: "36px", md: "56px" }}
          fontWeight="bold"
          textAlign="center"
        >
          Frequently asked
        </Text>
        <Text mt={3} mb={10} textAlign="center" color="#7F508B">
          Quick answers about shopping, accounts and handmade orders.
        </Text>

        <Accordion allowToggle bg="whiteAlpha.800" borderRadius="2xl" overflow="hidden" boxShadow="lg">
          {faqs.map((item) => (
            <AccordionItem key={item.q} borderColor="purple.100">
              <h2>
                <AccordionButton py={4} _expanded={{ bg: "purple.50", color: "#7F508B" }}>
                  <Box as="span" flex="1" textAlign="left" fontWeight="semibold" color="#7F508B">
                    {item.q}
                  </Box>
                  <AccordionIcon />
                </AccordionButton>
              </h2>
              <AccordionPanel pb={5} color="#434343" textAlign="left">
                {item.a}
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>

        <Box textAlign="center" mt={10}>
          <Button as={RouterLink} to="/contact" bg="#8C67E6" color="white" _hover={{ bg: "#7F508B" }}>
            Still need help? Contact us
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default FAQ;
