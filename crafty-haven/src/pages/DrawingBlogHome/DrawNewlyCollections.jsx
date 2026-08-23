import { Box, Image, SimpleGrid } from "@chakra-ui/react";
import React from "react";

const collections = [
  "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
];

const DrawNewlyCollections = () => {
  return (
    <SimpleGrid
      columns={{ base: 1, sm: 2, md: 3 }}
      spacing="12px"
      w={{ base: "94%", md: "80%" }}
      m="auto"
      mt="24px"
      mb="40px"
    >
      {collections.map((src) => (
        <Box key={src} overflow="hidden">
          <Image
            src={src}
            alt="new drawing collection"
            w="100%"
            h="180px"
            objectFit="cover"
            loading="lazy"
            decoding="async"
          />
        </Box>
      ))}
    </SimpleGrid>
  );
};

export default DrawNewlyCollections;
