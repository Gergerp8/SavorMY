import { Redirect } from "expo-router";
import { useSessionStore } from "../store/sessionStore";

export default function Index() {
  const demo_token = useSessionStore((s) => s.demo_token);
  return demo_token ? <Redirect href="/(tabs)/coach" /> : <Redirect href="/(auth)/login" />;
}
