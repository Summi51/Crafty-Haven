import { Box, Button, Flex, Image, Text } from "@chakra-ui/react";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DrawImagesSingle from "./DrawImagesSingle";
import DrawNewlyCollections from "./DrawNewlyCollections";
import DrawVideoPlayer from "./DrawVideoPlayer";
import ContactForm from "../CraftBlogHome/ContactForm";

const SingleDrawMainContent = () => {
  const [singleblog, setsingleblog] = useState({});
  const params = useParams();

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/drawingblogs/${params.singleid}`)
      .then((data) => setsingleblog(data));
  }, [params.singleid]);

  const post = singleblog?.data || {};

  return (
    <Box pt={{ base: 6, md: "50px" }} w={{ base: "94%", md: "80%" }} m={"auto"}>
      <Box w={{ base: "100%", md: "80%" }} m={"auto"} pb={4} borderTop={"2px solid black"}>
        <hr />
      </Box>
      <Flex
        w={{ base: "100%", md: "80%" }}
        m={"auto"}
        direction={{ base: "column", md: "row" }}
        align={{ base: "stretch", md: "center" }}
        gap={{ base: 4, md: 8 }}
      >
        <Box flex={{ md: "0 0 38%" }} maxW={{ md: "320px" }}>
          <Image
            src={post.img}
            alt={post.title || "artist"}
            w="100%"
            h={{ base: "220px", md: "260px" }}
            objectFit="cover"
            objectPosition="top"
            borderRadius="md"
          />
        </Box>
        <Box display={{ base: "none", md: "block" }} alignSelf="stretch" borderLeft="2px solid black" />
        <Box flex="1" minW={0} py={{ md: 2 }}>
          <Text
            fontSize={{ base: "20px", md: "26px" }}
            fontWeight={"bold"}
            mb={"12px"}
            fontFamily={"cursive"}
            fontStyle={"oblique"}
          >
            {post.title}
          </Text>
          <Text
            fontSize={{ base: "15px", md: "16px" }}
            fontFamily={"heading"}
            color="#434343"
            fontStyle={"oblique"}
            textAlign={"left"}
          >
            {post.desc}
          </Text>
          <Button color={"white"} backgroundColor={"teal"} mt={"16px"} size="sm">
            Read More
          </Button>
        </Box>
      </Flex>
      <Box w={{ base: "100%", md: "80%" }} m={"auto"} pt={4} borderBottom={"2px solid black"}>
        <hr />
      </Box>
      <Text textAlign={"center"} fontSize={{ base: "15px", md: "22px" }} fontWeight={"bold"} mt={"20px"} fontFamily={"body"} fontStyle={"oblique"}>
        Welcome to a drawing studio for sketchbooks, portraits, and daily line work.{" "}
        <Text as={"span"}>{post.title}</Text> Pencil, ink, watercolor, and quiet practice.
      </Text>
      <Box mb={"20px"} mt={"20px"}>
        <Image
          w={{ base: "100%", md: "50%" }}
          maxH="280px"
          objectFit="cover"
          m="auto"
          src={post.img1}
          alt={post.title || "drawing extra"}
          borderRadius="md"
        />
      </Box>
      <Box textAlign={"left"}>
        <Text fontSize={"16px"} fontFamily={"heading"} color="#434343" fontStyle={"oblique"}>
          {post.blog}
        </Text>
      </Box>
      <Box pt={"50px"}>
        <DrawVideoPlayer />
      </Box>
      <DrawImagesSingle />
      <Text color={"#7F508B"} backgroundImage={"linear-gradient(pink, white, #9797ED, lightblue)"} mx={"auto"} fontFamily={"Tangerine, cursive"} textDecoration={"underline double 1px"} fontStyle={"italic"} fontSize={"35px"} fontWeight={"bold"}>
        Newly Collections
      </Text>
      <DrawNewlyCollections />
      <ContactForm />
    </Box>
  );
};

export default SingleDrawMainContent;
