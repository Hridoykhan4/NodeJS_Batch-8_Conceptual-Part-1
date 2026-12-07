import {
  createServer,
  IncomingMessage,
  ServerResponse,
  type Server,
} from "http";
import routeHandler from "./routes/route";
import config from "./config";
import fs from "node:fs/promises";
import path from "path";
const server: Server = createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    routeHandler(req, res);
  },
);

server.listen(config.port, async () => {
  // const data = await fs.readFile(
  //   path.join(process.cwd(), "src", "database", "books.json"),
  //   { encoding: "utf-8" },
  // );
  // console.log(JSON.parse(data));
  // console.log({data});
  /* 
{
  data: '[{"id":1794675304165,"title":"PH Book","author":"Jhankar Mahmub"},{"id":1794675621319,"title":"PH Book 3","author":"Jhankar Mahmub","price":300},{"id":1796575314066,"title":"Khoka","author":"MR KHOkon","price":120}]'
}
*/
  console.log(`Server is running successfully: ${config.port}`);
});
