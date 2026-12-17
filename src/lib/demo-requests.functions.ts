import { createServerFn } from "@tanstack/react-start";

import { demoRequestSchema } from "./demo-request";
import { storeDemoRequest } from "./demo-requests.server";

export const submitDemoRequest = createServerFn({ method: "POST" })
  .inputValidator((d) => demoRequestSchema.parse(d))
  .handler(async ({ data }) => storeDemoRequest(data));
