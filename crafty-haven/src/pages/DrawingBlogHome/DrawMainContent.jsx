import { Box, Text } from "@chakra-ui/react";
import axios from "axios";
import React, { useEffect, useState } from "react";
import DrawMainContentCard from "./DrawMainContentCard";

const DrawMainContent = () => {
  const [drawing, setDrawing] = useState([]);

  const getDrawing = () => {
    axios.get(`http://localhost:8080/api/drawingblogs`).then((res) => {
      setDrawing((res.data || []).slice(0, 8));
    });
  };

  useEffect(() => {
    getDrawing();
  }, []);

  return (
    <Box w={{ base: "92%", md: "80%" }} mt={"50px"} m={"auto"}>
      <Box>
        <Text fontSize={"20px"} textAlign={"left"} mb={"15px"}>
          Here are the best drawing blogs!
        </Text>
      </Box>
      <Box>
        {drawing.map((item) => (
          <DrawMainContentCard
            key={item.id}
            title={item.title}
            img={item.img}
            desc={item.desc}
            link={`/drawblog/${item.id}`}
            img1={item.img1}
            blog={item.blog}
          />
        ))}
      </Box>
    </Box>
  );
};

export default DrawMainContent;
