import express from "express";
import { connectDB } from "./connectDB.js";
const app = express();
app.use(express.json());
const PORT = 5001;
app.listen(PORT, () => {
    connectDB();
    console.log(`server is running at ${PORT}`);
});
//# sourceMappingURL=index.js.map