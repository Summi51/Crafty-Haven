import { Box, Image, Link, SimpleGrid, Text, useBreakpointValue } from "@chakra-ui/react";
import React from "react";

const recommended = [
  {
    src: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=900&q=80",
    title: "Pencil portraits: start with light, not outlines",
  },
  {
    src: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
    title: "A sketchbook habit you will actually keep",
  },
  {
    src: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=900&q=80",
    title: "Ink line work and one confident stroke",
  },
  {
    src: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=80",
    title: "Charcoal landscapes: atmosphere over detail",
  },
];

const DrawSidebar = () => {
  const showSidebar = useBreakpointValue({ base: false, lg: true });
  if (!showSidebar) return null;

  return (
    <Box m={"auto"} w={"80%"}>
      <Box>
        <Text fontSize={"20px"} mb={"15px"} fontWeight={"bold"} color="#434343">
          Recommended
        </Text>
      </Box>
      <SimpleGrid>
        {recommended.map((item) => (
          <Box key={item.src} mb={"20px"}>
            <Image
              w={200}
              h="120px"
              objectFit="cover"
              src={item.src}
              alt={item.title}
              loading="lazy"
              decoding="async"
            />
            <Link
              textDecoration={"underline 1px blue"}
              color={"blue"}
              fontSize={"18px"}
              href="/drawblog"
            >
              {item.title}
            </Link>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default DrawSidebar;
