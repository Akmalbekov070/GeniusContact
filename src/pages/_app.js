import "@/styles/globals.css";
import { ChakraProvider } from "@chakra-ui/react";
import { Toaster } from "sonner";

export default function App({ Component, pageProps }) {
  return <ChakraProvider>
    <Component {...pageProps} />
    <Toaster position="top" />
  </ChakraProvider> 
}
