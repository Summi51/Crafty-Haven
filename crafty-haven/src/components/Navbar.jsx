import { MoonIcon, Search2Icon, SunIcon } from "@chakra-ui/icons";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  Box,
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  Image,
  Input,
  Link,
  ModalCloseButton,
  Text,
  useColorMode,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import React, { useRef, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AiOutlineMenu } from "react-icons/ai";
import CraftyHaven from "../Image/CraftyHaven.png";
import { useCart } from "./Context/CartContext";
const Navbar = () => {
  const location = useLocation();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isLogoutOpen,
    onOpen: onLogoutOpen,
    onClose: onLogoutClose,
  } = useDisclosure();
  const cancelRef = useRef();
  const toast = useToast();
  const [placement, setPlacement] = useState("left");
  const { colorMode, toggleColorMode } = useColorMode();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const { count, clearLocalCart } = useCart();

  const readAdmin = () => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null")?.role === "admin";
    } catch {
      return false;
    }
  };

  useEffect(() => {
    const syncAuth = () => {
      setIsAuthenticated(!!localStorage.getItem("token"));
      setIsAdmin(readAdmin());
    };

    syncAuth();
    window.addEventListener("storage", syncAuth);
    window.addEventListener("auth-changed", syncAuth);
    return () => {
      window.removeEventListener("storage", syncAuth);
      window.removeEventListener("auth-changed", syncAuth);
    };
  }, [location.pathname]);

  const handleAuthToggle = () => {
    if (isAuthenticated) {
      onLogoutOpen();
      return;
    }
    window.location.href = "/login";
  };

  const confirmLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    clearLocalCart();
    setIsAuthenticated(false);
    window.dispatchEvent(new Event("auth-changed"));
    onLogoutClose();
    toast({
      duration: 3000,
      position: "top-right",
      render: () => (
        <Box color="white" p={4} bg="#7F508B" borderRadius="md" boxShadow="xl">
          <Text fontWeight="bold" fontSize="md">Logged out</Text>
          <Text fontSize="sm" mt={1}>You have been signed out successfully.</Text>
        </Box>
      ),
    });
  };
    

  return (
    <>
      <Box
        top={"0"}
        // width={"100%"}
        backgroundImage={"linear-gradient(pink, white, #FFEBFF)"}
        p={2}
        textAlign={"center"}
        m={"auto"}
      >
        <Flex justifyContent={"space-around"} mt={"7"}>
          <Box display={["none", "none", "block", "block"]}>
            <Link href="/">
              <Image
                mb={3}
                w={200}
                h={50}
                fontWeight={"bold"}
                src={CraftyHaven}
                alt="logo"
              />
            </Link>
          </Box>

          {/* //Chakra Menu drop down with hamberger Icons */}
          {/* <Menu>
            <MenuButton display={["block", "block", "none", "none"]}>
              <Box display={["block", "block", "none", "none"]}>
                <AiOutlineMenu fontWeight={"bold"} fontSize={"30px"} />
              </Box>
            </MenuButton>
            
            <MenuList position={'relative'} zIndex={'999'}>
            <MenuItem>
                <Box>
                  <Link href="/" fontWeight={"medium"} color={"gray"}>
                    Home
                  </Link>
                </Box>
              </MenuItem>
              <MenuItem>
                <Box>
                  <Link href="/craftblog" fontWeight={"medium"} color={"gray"}>
                    Craft Blogs
                  </Link>
                </Box>
              </MenuItem>
              <MenuItem>
                <Box>
                  <Link
                    href="/drawblog"
                    color={"#8C67E6"}
                    fontWeight={"medium"}
                  >
                    Drawing Blogs
                  </Link>
                </Box>
              </MenuItem>
              <MenuItem>
                <Box>
                  <Link href="/product" fontWeight={"medium"} color={"gray"}>
                    Buy Products Online
                  </Link>
                </Box>
              </MenuItem>
              <MenuItem>
                <Box>
                  <Link href="/about" fontWeight={"medium"} color={"#8C67E6"}>
                    About us
                  </Link>
                </Box>
              </MenuItem>
              <MenuItem>
                <Box>
                  <Link href="/contact" color={"gray"} fontWeight={"medium"}>
                    Contact
                  </Link>
                </Box>
              </MenuItem>
              <MenuItem>
                <Box>
                  <Flex>
                    <Input
                      type="text"
                      w="250px"
                      border="none"
                      borderBottom={"1px solid #8C67E6"}
                      borderRadius={"none"}
                    />
                    <Search2Icon ml="-6" mt="3" />
                  </Flex>
                </Box>
              </MenuItem>
            </MenuList>
          </Menu> */}

          {/* Drawer */}
          <Box>
            <Box display={["block", "block", "none", "none"]}>
              <AiOutlineMenu color="#8C67E6"
                onClick={onOpen}
                fontWeight={"bold"}
                fontSize={"30px"}
              />
            </Box>

            <Drawer placement={placement} onClose={onClose} isOpen={isOpen}>
              <DrawerOverlay />
              <DrawerContent backgroundColor={"whitesmoke"}>
                <DrawerCloseButton
                  border={"none"}
                  mt={"2"}
                  backgroundColor={"#8C67E6"}
                />
                <DrawerHeader borderBottomWidth="1px" color={"gray"}>
                  Menu
                </DrawerHeader>
                <DrawerBody>
                  <Box mb={"20px"}>
                    <Link href="/" fontWeight={"medium"} color={"#8C67E6"}>
                      Home
                    </Link>
                  </Box>
                  <Box mb={"20px"}>
                    <Link
                      href="/craftblog"
                      fontWeight={"medium"}
                      color={"gray"}
                    >
                      Craft Blogs
                    </Link>
                  </Box>
                  <Box mb={"20px"}>
                    <Link
                      href="/drawblog"
                      color={"#8C67E6"}
                      fontWeight={"medium"}
                    >
                      Drawing Blogs
                    </Link>
                  </Box>
                  <Box mb={"20px"}>
                    <Link href="/product" fontWeight={"medium"} color={"gray"}>
                      Buy Products Online
                    </Link>
                  </Box>
                  <Box mb={"20px"}>
                    <Link href="/about" fontWeight={"medium"} color={"#8C67E6"}>
                      About us
                    </Link>
                  </Box>
                  <Box mb={"20px"}>
                    <Link href="/contact" color={"gray"} fontWeight={"medium"}>
                      Contact
                    </Link>
                  </Box>
                  <Box mb={"20px"}>
                    <Link href="/faq" color={"#8C67E6"} fontWeight={"medium"}>
                      FAQ
                    </Link>
                  </Box>
                  <Box mb={"20px"}>
                    <Link href="/cart" color={"#8C67E6"} fontWeight={"medium"}>
                      Cart{count > 0 ? ` (${count})` : ""}
                    </Link>
                  </Box>
                  <Box mb={"20px"}>
                    <Link href="/orders" color={"gray"} fontWeight={"medium"}>
                      Orders
                    </Link>
                  </Box>
                  {isAdmin && (
                    <Box mb={"20px"}>
                      <Link href="/admin" color={"#8C67E6"} fontWeight={"medium"}>
                        Admin
                      </Link>
                    </Box>
                  )}
                  {/* <Box mb={"6px"}>
                    <MdLightMode color="gray" />
                  </Box> */}
                  <Box mb={"20px"}>
                    <Flex>
                      <Input
                        type="text"
                        w="250px"
                        border="none"
                        borderBottom={"1px solid #8C67E6"}
                        borderRadius={"none"}
                      />
                      <Search2Icon color="#8C67E6" ml="-6" mt="3" />
                    </Flex>
                  </Box>
                </DrawerBody>
              </DrawerContent>
            </Drawer>
          </Box>

          <Box pt="20px" display={["none", "none", "block", "block"]}>
            <Link href="/craftblog" fontWeight={"medium"} color={"gray"}>
              Craft Blogs
            </Link>
          </Box>

          <Box pt="20px" display={["none", "none", "block", "block"]}>
            <Link href="/drawblog" color={"#8C67E6"} fontWeight={"medium"}>
              Drawing Blogs
            </Link>
          </Box>

          <Box pt="20px" display={["none", "none", "block", "block"]}>
            <Link href="/product" fontWeight={"medium"} color={"gray"}>
              Buy Products Online
            </Link>
          </Box>

          <Box pt="20px" display={["none", "none", "block", "block"]}>
            <Link href="/about" fontWeight={"medium"} color={"#8C67E6"}>
              About us
            </Link>
          </Box>

          <Box pt="20px" display={["none", "none", "block", "block"]}>
            <Link href="/contact" color={"gray"} fontWeight={"medium"}>
              Contact
            </Link>
          </Box>

          <Box pt="20px" display={["none", "none", "block", "block"]}>
            <Link href="/cart" color={"#8C67E6"} fontWeight={"medium"}>
              Cart{count > 0 ? ` (${count})` : ""}
            </Link>
          </Box>

          <Box pt="20px" display={["none", "none", "block", "block"]}>
            <Link href="/orders" color={"gray"} fontWeight={"medium"}>
              Orders
            </Link>
          </Box>

          {isAdmin && (
            <Box pt="20px" display={["none", "none", "block", "block"]}>
              <Link href="/admin" color={"#8C67E6"} fontWeight={"medium"}>
                Admin
              </Link>
            </Box>
          )}

          <Box display={["none", "none", "block", "block"]}>
            <Flex>
              <Input
                type="text"
                w="250px"
                border="none"
                borderBottom={"1px solid #8C67E6"}
                borderRadius={"none"}
              />
              <Search2Icon color="#8C67E6" ml="-6" mt="3" />
            </Flex>
          </Box>

          <Button backgroundColor={'#8C67E6'} onClick={toggleColorMode}>
            {colorMode === "light" ? <MoonIcon /> : <SunIcon color={'black'}/>}
          </Button>

          {/* <Button background={"#8C67E6"}>
            <Link href="/login">Login</Link>
          </Button> */}

        <Button background={"#8C67E6"} onClick={handleAuthToggle}>
          {isAuthenticated ? "Logout" : "Login"}
        </Button>

        </Flex>
      </Box>

      <AlertDialog
        isOpen={isLogoutOpen}
        leastDestructiveRef={cancelRef}
        onClose={onLogoutClose}
        isCentered
      >
        <AlertDialogOverlay bg="blackAlpha.400">
          <AlertDialogContent mx={4} borderRadius="lg">
            <ModalCloseButton />
            <AlertDialogHeader fontSize="lg" fontWeight="bold" color="#7F508B" pr={12}>
              Log out?
            </AlertDialogHeader>
            <AlertDialogBody color="#434343">
              You will be signed out of Crafty Haven. You can cancel if you want to stay logged in.
            </AlertDialogBody>
            <AlertDialogFooter>
              <Button ref={cancelRef} onClick={onLogoutClose} variant="outline">
                Cancel
              </Button>
              <Button background="#8C67E6" color="white" onClick={confirmLogout} ml={3} _hover={{ background: "#7F508B" }}>
                Logout
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </>
  );
};

export default Navbar;
