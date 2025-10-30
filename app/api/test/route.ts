import { checkBotId } from "botid/server";

export async function POST() {
  const result = await checkBotId();
  console.log(result);

  return Response.json(result);
}
