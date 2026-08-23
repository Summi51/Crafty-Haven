import { Box, Flex, Image, Link, SimpleGrid, Text } from "@chakra-ui/react";
import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import CraftyHaven from "../Image/CraftyHaven.png";
const Footer = () => {
  return (
    <Box
      width={"100%"}
      backgroundColor={"#8C67E6"}
      // mt={"30px"}
      pt={"30px"}
      backgroundImage={"linear-gradient(pink, #FFEBFF, white)"}
    >
      <SimpleGrid color={"#7F508B"} columns={[1, 2, 3, 4]} fontWeight={"bold"}>
        <Text>COMPANY</Text>
        <Text>PRODUCTS</Text>
        <Text>RESOURCES</Text>
        <Text>SOCIAL</Text>
      </SimpleGrid>

      <SimpleGrid columns={[1, 2, 3, 4]} pt={"30px"}>
        <Link href="/about">About Us</Link>
        <Link href="/product">Handmade Shop</Link>
        <Link href="/craftblog">Craft Blogs</Link>
        <Link href="https://twitter.com" isExternal>Twitter</Link>
      </SimpleGrid>

      <SimpleGrid columns={[1, 2, 3, 4]} pt={"10px"}>
        <Link href="/contact">Contact</Link>
        <Link href="/orders">Track Orders</Link>
        <Link href="/drawblog">Drawing Blogs</Link>
        <Link href="https://facebook.com" isExternal>Facebook</Link>
      </SimpleGrid>

      <SimpleGrid columns={[1, 2, 3, 4]} pt={"10px"}>
        <Link href="/faq">FAQ</Link>
        <Link href="/cart">Cart</Link>
        <Link href="/signup">Create Account</Link>
        <Link href="https://instagram.com" isExternal>Instagram</Link>
      </SimpleGrid>

      <SimpleGrid columns={[1, 2, 3, 4]} pt={"10px"}>
        <Link href="mailto:hello@craftyhaven.com">hello@craftyhaven.com</Link>
        <Link href={`https://wa.me/919876543210`} isExternal>WhatsApp Support</Link>
        <Link href="/login">Login</Link>
        <Link href="https://pinterest.com" isExternal>Pinterest</Link>
      </SimpleGrid>

      <SimpleGrid columns={[1, 2, 3, 4]} pt={"15px"}>
        <Flex justifyContent={"space-evenly"} mt={"20px"}>
          <Flex>
            <Box>
              <FaTwitter color="1DA1F2" fontSize={"30px"} />
            </Box>
            <Box>
              <FaYoutube color="red" fontSize={"30px"} />
            </Box>
            <Box>
              <FaFacebookF color="blue" fontSize={"30px"} />
            </Box>
            <Box>
              <FaInstagram color="red" fontSize={"30px"} />
            </Box>
          </Flex>
        </Flex>
        <Box display={["none", "none", "none", "block"]}>
          <Image w={200} h={50} src={CraftyHaven} alt="logo" />
        </Box>
      </SimpleGrid>

      <Box pb={"20px"} mt={"20px"} fontWeight={"bold"} color={"#7F508B"}>
        © 2023 CraftyHaven
      </Box>
    </Box>
  );
};

export default Footer;
