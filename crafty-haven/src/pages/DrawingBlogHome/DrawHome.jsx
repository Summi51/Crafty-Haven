import { Box, Flex, Image, Text } from "@chakra-ui/react";
import React from "react";
import DrawSidebar from "./DrawSidebar";

const DrawHome = () => {
  return (
    <Box width={{ base: "92%", md: "80%" }} m={"auto"}>
      <Box>
        <Text
          fontSize={{ base: "22px", md: "30px" }}
          fontWeight={"bold"}
          fontFamily={"heading"}
          color="#434343"
          fontStyle={"oblique"}
          mb={{ base: 6, md: "50px" }}
          pt={{ base: 6, md: "50px" }}
          textDecoration={"underline"}
        >
          The Top Drawing Blogs, Sketchbooks & Artists To Follow
        </Text>
      </Box>

      <Flex
        justifyContent={"space-around"}
        direction={{ base: "column", lg: "row" }}
        gap={6}
      >
        <Box flex="1" minW={0}>
          <Text fontSize={{ base: "16px", md: "20px" }} textAlign={"left"} mb={"15px"}>
            A home for pencil, ink, watercolor, and daily sketch practice —
            drawing that starts with looking, not with a perfect line.
          </Text>
          <Box>
            <Image
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80"
              alt="drawing blog"
              w="100%"
              maxH="360px"
              objectFit="cover"
              loading="lazy"
              decoding="async"
            />
          </Box>
          <Text
            fontSize={{ base: "16px", md: "20px" }}
            textAlign={"left"}
            mb={"15px"}
            mt={{ base: 6, md: "50px" }}
          >
            Follow sketchbook habits, portrait studies, gesture drills, and
            still-life notes from artists who draw every day. Open a post, pick
            up a pencil, and keep the page moving.
          </Text>
        </Box>
        <Box>
          <DrawSidebar />
        </Box>
      </Flex>
    </Box>
  );
};

export default DrawHome;
