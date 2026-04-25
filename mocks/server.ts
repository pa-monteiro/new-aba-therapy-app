import { config } from "@/config";
import { createServer, Response } from "miragejs";
import usersData from "./data/users.json";

export function makeServer({ environment = "development" } = {}) {
  return createServer({
    environment,

    routes() {      
      this.urlPrefix = config.API_URL;
      this.namespace = "api";

      // ===== AUTH =====
      this.post("/auth/login", (schema, request) => {
        const { email } = JSON.parse(request.requestBody);
        
        const user = usersData.users.find((u: any) => u.email === email);

        if (user) {
          return { isSigned: true, user };
        }

        // Retornando erro 401
        return new Response(401, {}, { isSigned: false, error: "Invalid credentials" });
      });      
    },
  });
}