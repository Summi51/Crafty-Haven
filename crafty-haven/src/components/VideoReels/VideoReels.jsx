import { Box, Flex, Text } from "@chakra-ui/react";
import React, { useEffect, useRef } from "react";

const reels = [
  { title: "Pottery studio", src: "https://assets.mixkit.co/videos/49364/49364-720.mp4" },
  { title: "Clay vases", src: "https://assets.mixkit.co/videos/40022/40022-720.mp4" },
  { title: "Ceramic brushes", src: "https://assets.mixkit.co/videos/12421/12421-720.mp4" },
  { title: "Paint texture", src: "https://assets.mixkit.co/videos/40322/40322-720.mp4" },
  { title: "Clay pot art", src: "https://assets.mixkit.co/videos/16974/16974-720.mp4" },
  { title: "Canvas painting", src: "https://assets.mixkit.co/active_storage/video_items/100473/1724285261/100473-video-720.mp4" },
];

const VideoReels = () => {
  const rowRef = useRef(null);

  useEffect(() => {
    const videos = rowRef.current?.querySelectorAll("video") || [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.55 }
    );
    videos.forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, []);

  return (
    <Box py={{ base: 8, md: 12 }} px={{ base: 3, md: 6 }}>
      <Text
        color="#7F508B"
        backgroundImage="linear-gradient(pink, #9797ED)"
        fontFamily="Tangerine, cursive"
        textDecoration="underline double 1px"
        fontStyle="italic"
        fontSize={{ base: "28px", md: "50px" }}
        fontWeight="bold"
        textAlign="center"
        mb={6}
      >
        Craft Reels
      </Text>
      <Flex
        ref={rowRef}
        overflowX="auto"
        gap={4}
        pb={3}
        px={1}
        css={{
          scrollSnapType: "x mandatory",
          "&::-webkit-scrollbar": { height: "6px" },
          "&::-webkit-scrollbar-thumb": { background: "#8C67E6", borderRadius: "8px" },
        }}
      >
        {reels.map((reel) => (
          <Box
            key={reel.title}
            flex="0 0 auto"
            w={{ base: "180px", md: "220px" }}
            h={{ base: "320px", md: "390px" }}
            borderRadius="2xl"
            overflow="hidden"
            position="relative"
            boxShadow="xl"
            scrollSnapAlign="start"
            bg="black"
          >
            <video
              src={reel.src}
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <Box
              position="absolute"
              bottom={0}
              left={0}
              right={0}
              p={3}
              bg="linear-gradient(transparent, rgba(0,0,0,0.7))"
            >
              <Text color="white" fontWeight="bold" fontSize="sm">
                {reel.title}
              </Text>
            </Box>
          </Box>
        ))}
      </Flex>
    </Box>
  );
};

export default VideoReels;
