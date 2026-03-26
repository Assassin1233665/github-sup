import { Toaster } from "sonner";
import SubmitTicket from "./pages/SubmitTicket";

export default function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#141414",
            color: "#e5e5e5",
            border: "1px solid #2a2a2a",
          },
        }}
      />
      <SubmitTicket />
    </>
  );
}
