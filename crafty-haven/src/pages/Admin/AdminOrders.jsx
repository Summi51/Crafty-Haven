import { Box, Button, Flex, Heading, Select, Table, Tbody, Td, Text, Th, Thead, Tr, useToast } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { adminRequest } from "./adminApi";

const STATUSES = ["placed", "confirmed", "packed", "shipped", "out_for_delivery", "delivered", "cancelled"];
const PAYMENTS = ["pending", "paid", "refund_requested", "refunded"];

const AdminOrders = () => {
  const toast = useToast();
  const [orders, setOrders] = useState([]);

  const load = async () => {
    const data = await adminRequest("get", "/orders");
    setOrders(data.orders || []);
  };

  useEffect(() => { load().catch(() => {}); }, []);

  const update = async (orderId, body) => {
    try {
      await adminRequest("patch", `/orders/${orderId}`, body);
      toast({ title: "Order updated", status: "success", duration: 2000, position: "top-right" });
      await load();
    } catch (err) {
      toast({ title: err.response?.data?.msg || "Update failed", status: "error", duration: 2500, position: "top-right" });
    }
  };

  return (
    <Box>
      <Heading size="lg" color="#7F508B" mb={6}>Orders</Heading>
      <Box overflowX="auto" bg="white" borderRadius="xl" boxShadow="sm">
        <Table size="sm">
          <Thead bg="purple.50">
            <Tr>
              <Th>Order</Th>
              <Th>Customer</Th>
              <Th>Items</Th>
              <Th>Total</Th>
              <Th>Status</Th>
              <Th>Payment</Th>
            </Tr>
          </Thead>
          <Tbody>
            {orders.map((order) => (
              <Tr key={order.orderId}>
                <Td>
                  <Text fontWeight="bold">{order.orderId}</Text>
                  <Text fontSize="xs" color="gray.500">{new Date(order.createdAt).toLocaleString()}</Text>
                </Td>
                <Td>
                  <Text>{order.shippingAddress?.name}</Text>
                  <Text fontSize="xs" color="gray.500">{order.email}</Text>
                </Td>
                <Td>{order.items?.map((item) => `${item.title} x${item.quantity}`).join(", ")}</Td>
                <Td>₹{order.total}</Td>
                <Td>
                  <Select size="sm" value={order.status} onChange={(e) => update(order.orderId, { status: e.target.value })}>
                    {STATUSES.map((status) => <option key={status} value={status}>{status.replaceAll("_", " ")}</option>)}
                  </Select>
                </Td>
                <Td>
                  <Flex direction="column" gap={2}>
                    <Select size="sm" value={order.paymentStatus} onChange={(e) => update(order.orderId, { paymentStatus: e.target.value })}>
                      {PAYMENTS.map((status) => <option key={status} value={status}>{status.replaceAll("_", " ")}</option>)}
                    </Select>
                    {order.status !== "cancelled" && (
                      <Button size="xs" colorScheme="red" variant="outline" onClick={() => update(order.orderId, { status: "cancelled", note: "Cancelled by admin" })}>
                        Cancel
                      </Button>
                    )}
                  </Flex>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
        {!orders.length && <Text p={6} color="gray.500">No orders yet.</Text>}
      </Box>
    </Box>
  );
};

export default AdminOrders;
