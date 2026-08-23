import { Box, Heading, SimpleGrid, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { adminRequest } from "./adminApi";

const StatCard = ({ label, value }) => (
  <Box bg="white" p={5} borderRadius="xl" boxShadow="sm" border="1px solid #E9D8FD">
    <Text fontSize="sm" color="gray.500">{label}</Text>
    <Heading size="lg" color="#7F508B" mt={1}>{value}</Heading>
  </Box>
);

const Bar = ({ label, value, max, color }) => (
  <Box mb={3}>
    <Text fontSize="sm" mb={1} color="#434343">{label} ({value})</Text>
    <Box bg="purple.50" h="10px" borderRadius="full" overflow="hidden">
      <Box bg={color} h="100%" w={`${max ? Math.max(6, (value / max) * 100) : 0}%`} />
    </Box>
  </Box>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    adminRequest("get", "/stats")
      .then((data) => setStats(data.stats))
      .catch((err) => setError(err.response?.data?.msg || "Failed to load dashboard"));
  }, []);

  if (error) return <Text color="red.500">{error}</Text>;
  if (!stats) return <Text color="#7F508B">Loading dashboard...</Text>;

  const statusEntries = Object.entries(stats.statusCounts || {});
  const maxStatus = Math.max(1, ...statusEntries.map(([, n]) => n));
  const maxCat = Math.max(1, stats.artCount, stats.craftCount);

  return (
    <Box>
      <Heading size="lg" color="#7F508B" mb={6}>Dashboard</Heading>
      <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap={4} mb={8}>
        <StatCard label="Products" value={stats.products} />
        <StatCard label="Orders" value={stats.orders} />
        <StatCard label="Customers" value={stats.users} />
        <StatCard label="Revenue" value={`₹${Number(stats.revenue || 0).toLocaleString()}`} />
      </SimpleGrid>
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
        <Box bg="white" p={6} borderRadius="xl" boxShadow="sm">
          <Heading size="sm" color="#7F508B" mb={4}>Products by category</Heading>
          <Bar label="Art" value={stats.artCount} max={maxCat} color="#8C67E6" />
          <Bar label="Craft" value={stats.craftCount} max={maxCat} color="#D53F8C" />
        </Box>
        <Box bg="white" p={6} borderRadius="xl" boxShadow="sm">
          <Heading size="sm" color="#7F508B" mb={4}>Orders by status</Heading>
          {statusEntries.map(([status, count]) => (
            <Bar key={status} label={status.replaceAll("_", " ")} value={count} max={maxStatus} color="#8C67E6" />
          ))}
        </Box>
      </SimpleGrid>
    </Box>
  );
};

export default AdminDashboard;
