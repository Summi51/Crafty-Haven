import React from "react";
import { Box } from "@chakra-ui/react";
import DrawHome from "./DrawingBlogHome/DrawHome";
import DrawMainContent from "./DrawingBlogHome/DrawMainContent";

const DrawingBlog = () => {
  return (
    <Box backgroundColor={"#E8E8E8"}>
      <DrawHome />
      <DrawMainContent />
    </Box>
  );
};

export default DrawingBlog;
