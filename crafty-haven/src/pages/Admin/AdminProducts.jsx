import {
  Box, Button, Flex, FormControl, FormLabel, Heading, Image, Input,
  Select, SimpleGrid, Text, Textarea, useToast,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { adminRequest } from "./adminApi";

const empty = { desc: "", img: "", price: "", rating: 4, category: "craft" };

const AdminProducts = () => {
  const toast = useToast();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const data = await adminRequest("get", "/products");
    setProducts(data.products || []);
  };

  useEffect(() => { load().catch(() => {}); }, []);

  const notify = (title, status = "success") =>
    toast({ title, status, duration: 2500, position: "top-right", isClosable: true });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await adminRequest("put", `/products/${editingId}`, form);
        notify("Product updated");
      } else {
        await adminRequest("post", "/products", form);
        notify("Product added to shop");
      }
      setForm(empty);
      setEditingId(null);
      await load();
    } catch (err) {
      notify(err.response?.data?.msg || "Save failed", "error");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({ desc: item.desc, img: item.img, price: item.price, rating: item.rating, category: item.category });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this product from the shop?")) return;
    try {
      await adminRequest("delete", `/products/${id}`);
      notify("Product deleted");
      await load();
    } catch (err) {
      notify(err.response?.data?.msg || "Delete failed", "error");
    }
  };

  return (
    <Box>
      <Heading size="lg" color="#7F508B" mb={6}>{editingId ? "Edit product" : "Add product"}</Heading>
      <Box as="form" onSubmit={handleSubmit} bg="white" p={6} borderRadius="xl" mb={8} boxShadow="sm">
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
          <FormControl isRequired>
            <FormLabel>Name</FormLabel>
            <Input value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Category</FormLabel>
            <Select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option value="art">Art</option>
              <option value="craft">Craft</option>
            </Select>
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Price</FormLabel>
            <Input type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          </FormControl>
          <FormControl>
            <FormLabel>Rating (0-5)</FormLabel>
            <Input type="number" min="0" max="5" step="0.1" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} />
          </FormControl>
          <FormControl gridColumn={{ md: "1 / -1" }}>
            <FormLabel>Image URL</FormLabel>
            <Textarea rows={2} value={form.img} onChange={(e) => setForm({ ...form, img: e.target.value })} />
          </FormControl>
        </SimpleGrid>
        <Flex mt={4} gap={3}>
          <Button type="submit" bg="#8C67E6" color="white" isLoading={saving} _hover={{ bg: "#7F508B" }}>
            {editingId ? "Update product" : "Add product"}
          </Button>
          {editingId && <Button onClick={() => { setEditingId(null); setForm(empty); }}>Cancel</Button>}
        </Flex>
      </Box>

      <Heading size="md" color="#7F508B" mb={4}>All products ({products.length})</Heading>
      <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} gap={4}>
        {products.map((item) => (
          <Box key={item.id} bg="white" p={4} borderRadius="lg" boxShadow="sm">
            <Image src={item.img} alt={item.desc} h="140px" w="100%" objectFit="cover" borderRadius="md" mb={3} fallbackSrc="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=600&q=80" />
            <Text fontWeight="bold">{item.desc}</Text>
            <Text fontSize="sm" color="gray.600">₹{item.price} · {item.category} · {item.rating}★</Text>
            <Flex gap={2} mt={3}>
              <Button size="sm" onClick={() => startEdit(item)}>Edit</Button>
              <Button size="sm" colorScheme="red" variant="outline" onClick={() => remove(item.id)}>Delete</Button>
            </Flex>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default AdminProducts;
