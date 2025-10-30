import { initBotId } from "botid/client/core";

initBotId({
  protect: [
    {
      path: "/api/test",
      method: "POST",
    },
  ],
});
