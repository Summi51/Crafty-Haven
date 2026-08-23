import { Box, Image, SimpleGrid, Text } from "@chakra-ui/react";
import React from "react";

const lovedDrawings = [
  "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&q=80",
];

const studioDays = [
  "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=900&q=80",
];

const DrawImagesSingle = () => {
  return (
    <Box px={{ base: 3, md: 0 }}>
      <Box mt={{ base: 8, md: "50px" }} textAlign={"center"} mb={"50px"}>
        <Box w={"100%"} m={"auto"} borderTop={"2px solid black"}>
          <hr />
        </Box>
        <Box>
          <Text fontSize={{ base: "22px", md: "30px" }} fontWeight={"bold"} mt={"20px"}>
            Most Loved Drawings
          </Text>
          <Text fontSize={{ base: "16px", md: "19px" }} m={"20px"}>
            Sketchbook pages, portraits, and studies readers keep coming back to.
          </Text>
        </Box>

        <SimpleGrid gap={"20px"} columns={{ base: 1, sm: 2, md: 4 }}>
          {lovedDrawings.map((src) => (
            <Image
              key={src}
              w="100%"
              h="160px"
              objectFit="cover"
              src={src}
              alt="loved drawing"
              loading="lazy"
              decoding="async"
            />
          ))}
        </SimpleGrid>
        <Box w={"100%"} m={"auto"} pt={"40px"} borderBottom={"2px solid black"}>
          <hr />
        </Box>

        <Box mt={"50px"} textAlign={"center"} mb={"50px"}>
          <Box w={"100%"} m={"auto"} borderTop={"2px solid black"}>
            <hr />
          </Box>
          <Box>
            <Text fontSize={{ base: "22px", md: "30px" }} fontWeight={"bold"} mt={"20px"}>
              Studio Drawing Days
            </Text>
            <Text fontSize={{ base: "16px", md: "19px" }} m={"20px"}>
              Ideas and studies for a quieter, more focused drawing practice.
            </Text>
          </Box>

          <SimpleGrid gap={"20px"} columns={{ base: 1, sm: 2, md: 4 }}>
            {studioDays.map((src) => (
              <Image
                key={src}
                w="100%"
                h="160px"
                objectFit="cover"
                src={src}
                alt="studio drawing"
                loading="lazy"
                decoding="async"
              />
            ))}
          </SimpleGrid>
          <Box w={"100%"} m={"auto"} pt={"40px"} borderBottom={"2px solid black"}>
            <hr />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default DrawImagesSingle;
