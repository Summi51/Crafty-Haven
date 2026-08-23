import { Box, Image, Link, Text } from "@chakra-ui/react";
import React from "react";

const CRAFT_FALLBACKS = [
  "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1460661411761-c3af7d3f4e37?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1493106819501-66d381c466f1?auto=format&fit=crop&w=900&q=80",
];

const isBrokenSrc = (src) =>
  !src || /ytimg\.com|i\.ytimg|maxresdefault|hqdefault/i.test(src);

const GetCardHome = ({ img, blog, desc, link, id = 0 }) => {
  const src = isBrokenSrc(img)
    ? CRAFT_FALLBACKS[Number(id) % CRAFT_FALLBACKS.length]
    : img;

  return (
    <Box
      borderRadius="lg"
      m={"auto"}
      w={{ base: "92%", md: "80%", lg: "70%" }}
      overflow="hidden"
      alignItems={"flex-start"}
      pt={{ base: "28px", md: "50px" }}
    >
      <Box>
        <Image
          w={{ base: "100%", sm: "70%", md: "40%" }}
          maxH="280px"
          objectFit="cover"
          m="auto"
          src={src}
          alt={desc || "craft"}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = CRAFT_FALLBACKS[0];
          }}
        />
      </Box>

      <Box p={{ base: 3, md: 4 }}>
        <Text
          fontWeight="bold"
          fontSize={{ base: "md", md: "lg" }}
          mb="2"
          color={"#7F508B"}
          textDecoration={"underline double 1px"}
        >
          {desc}
        </Text>
        <Box width={{ base: "100%", md: "80%" }} m={"auto"} textAlign={"left"}>
          <Text fontSize="sm" noOfLines={{ base: 5, md: 8 }}>
            {blog}
            <Text as={"span"}>
              <Link textDecoration={"none"} href={link}>
                <Text
                  color={"#7F508B"}
                  textDecoration={"underline double 1px"}
                  fontWeight={"bold"}
                >
                  See More...
                </Text>
              </Link>
            </Text>
          </Text>
        </Box>
      </Box>
    </Box>
  );
};

export default GetCardHome;
