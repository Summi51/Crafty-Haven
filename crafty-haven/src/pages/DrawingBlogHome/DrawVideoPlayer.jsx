import { Box, Text } from "@chakra-ui/react";
import React from "react";

const DrawVideoPlayer = () => {
  return (
    <Box width={{ base: "94%", md: "80%" }} m="auto">
      <Box width="100%" m="auto" textAlign="center">
        <Text
          mt="30px"
          mb={{ base: 6, md: "50px" }}
          color={"#7F508B"}
          backgroundImage={"linear-gradient(pink, #9797ED)"}
          mx="auto"
          fontFamily={"Tangerine, cursive"}
          textDecoration={"underline double 1px"}
          fontStyle={"italic"}
          fontSize={{ base: "26px", md: "35px" }}
          fontWeight={"bold"}
        >
          Pencil Drawing
        </Text>
      </Box>
      <Box
        as="iframe"
        title="Pencil portrait drawing lesson"
        src="https://www.youtube.com/embed/pMC0Cx3Uk84"
        w="100%"
        h={{ base: "220px", md: "315px" }}
        border="0"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />

      <Box width="100%" m="auto" textAlign="center">
        <Text
          mt="30px"
          mb={{ base: 6, md: "50px" }}
          color={"#7F508B"}
          backgroundImage={"linear-gradient(pink, #9797ED)"}
          mx="auto"
          fontFamily={"Tangerine, cursive"}
          textDecoration={"underline double 1px"}
          fontStyle={"italic"}
          fontSize={{ base: "26px", md: "35px" }}
          fontWeight={"bold"}
        >
          Sketchbook Practice
        </Text>
      </Box>
      <Box
        as="iframe"
        title="Sketchbook drawing practice"
        src="https://www.youtube.com/embed/ewMksAbgdBI"
        w="100%"
        h={{ base: "220px", md: "315px" }}
        border="0"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </Box>
  );
};

export default DrawVideoPlayer;
