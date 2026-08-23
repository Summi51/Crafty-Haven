import { Box, Image, SimpleGrid } from "@chakra-ui/react";
import React from "react";

const collections = [
  "https://i.ytimg.com/vi/-ZKzfLTTdU8/maxresdefault.jpg",
  "https://diyjoy.com/wp-content/uploads/2020/01/paper-rose-mobile-1.jpg",
  "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80",
  "https://diyjoy.com/wp-content/uploads/2021/04/paint-wine-bottle-1.jpg",
  "https://i.pinimg.com/736x/75/e8/23/75e823578e82d1e6496fe8c67c8ac9d2.jpg",
];

const NewlyCollections = () => {
  return (
    <>
      <SimpleGrid
        pt={"50px"}
        pb={"50px"}
        w={"100%"}
        gap={"10px"}
        m={"auto"}
        columns={{ base: 1, sm: 2, md: 3 }}
      >
        {collections.map((src) => (
          <Box key={src} overflow="hidden">
            <Image
              boxSize="200px"
              objectFit="cover"
              mx="auto"
              w="100%"
              src={src}
              alt="new collection"
              loading="lazy"
              decoding="async"
            />
          </Box>
        ))}
      </SimpleGrid>
    </>
  );
};

export default NewlyCollections;
