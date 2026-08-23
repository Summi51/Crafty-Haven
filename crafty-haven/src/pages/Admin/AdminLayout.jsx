import { Box, Button, Flex, Heading, Text, VStack } from "@chakra-ui/react";
import React, { useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { isAdminUser } from "./adminApi";

const links = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/products", label: "Products" },
  { to: "/admin/orders", label: "Orders" },
];

const AdminLayout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("token") || !isAdminUser()) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  return (
    <Flex minH="80vh" direction={{ base: "column", md: "row" }} bg="#F8F1FB">
      <Box
        w={{ base: "100%", md: "230px" }}
        bg="white"
        borderRight="1px solid #E9D8FD"
        p={5}
      >
        <Heading size="md" color="#7F508B" mb={1}>
          Admin
        </Heading>
        <Text fontSize="sm" color="gray.500" mb={6}>
          Crafty Haven studio
        </Text>
        <VStack align="stretch" spacing={2}>
          {links.map((link) => (
            <Button
              key={link.to}
              as={NavLink}
              to={link.to}
              end={link.end}
              justifyContent="flex-start"
              variant="ghost"
              color="#7F508B"
              _activeLink={{ bg: "#8C67E6", color: "white" }}
            >
              {link.label}
            </Button>
          ))}
          <Button as={NavLink} to="/product" variant="outline" size="sm" mt={4} color="#7F508B" borderColor="#8C67E6">
            View shop
          </Button>
          <Button
            size="sm"
            variant="ghost"
            color="red.500"
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              window.dispatchEvent(new Event("auth-changed"));
              navigate("/login");
            }}
          >
            Logout
          </Button>
        </VStack>
      </Box>
      <Box flex="1" p={{ base: 4, md: 8 }}>
        <Outlet />
      </Box>
    </Flex>
  );
};

export default AdminLayout;
