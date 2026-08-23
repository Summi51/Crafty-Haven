import { Box, Button, Flex, Select, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const RATINGS = ["2.5", "3.5", "4.5"];

const Sidebar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState(searchParams.get("order") || searchParams.get("sort") || "asc");
  const [filter, setFilter] = useState(searchParams.get("category") || "");
  const [rating, setRating] = useState(searchParams.get("rating") || "");

  useEffect(() => {
    const params = { order: sort || "asc" };
    if (filter) params.category = filter;
    if (rating) params.rating = rating;
    const next = new URLSearchParams(params).toString();
    if (searchParams.toString() !== next) {
      setSearchParams(params, { replace: true });
    }
  }, [sort, filter, rating, searchParams, setSearchParams]);

  return (
    <Box
      mt={{ base: 6, lg: "50px" }}
      mb={{ base: 0, lg: "50px" }}
      border={"1.5px solid teal"}
      p={4}
      borderRadius="md"
      boxShadow="md"
      w="100%"
    >
      <Box mb={4}>
        <Text fontSize="lg" fontWeight="bold" color="teal.600" mb={2}>
          Sort by Price
        </Text>
        <Select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          colorScheme="teal"
          variant="outline"
          border={"1px solid teal"}
        >
          <option value="asc">Low To High</option>
          <option value="desc">High To Low</option>
        </Select>
      </Box>
      <Box mb={4}>
        <Text fontSize="lg" fontWeight="bold" color="teal.600" mb={2}>
          Choose Category
        </Text>
        <Flex flexDirection="column" gap={1}>
          <label>
            <input
              onChange={() => setFilter("")}
              checked={filter === ""}
              type="radio"
              name="category"
            />
            <Text as="span" fontSize="md" ml={2}>
              All
            </Text>
          </label>
          <label>
            <input
              onChange={(e) => setFilter(e.target.value)}
              value="art"
              checked={filter === "art"}
              type="radio"
              name="category"
            />
            <Text as="span" fontSize="md" ml={2}>
              Art
            </Text>
          </label>
          <label>
            <input
              onChange={(e) => setFilter(e.target.value)}
              value="craft"
              checked={filter === "craft"}
              type="radio"
              name="category"
            />
            <Text as="span" fontSize="md" ml={2}>
              Craft
            </Text>
          </label>
        </Flex>
      </Box>
      <Box>
        <Text fontSize="lg" fontWeight="bold" color="teal.600" mb={2}>
          Filter by Rating
        </Text>
        <Flex wrap="wrap" gap={2}>
          {RATINGS.map((value) => (
            <Button
              key={value}
              onClick={() => setRating((prev) => (prev === value ? "" : value))}
              size="sm"
              colorScheme="teal"
              variant={rating === value ? "solid" : "outline"}
            >
              {value}+
            </Button>
          ))}
        </Flex>
      </Box>
    </Box>
  );
};

export default Sidebar;
