import express from "express"
import mongoose from "mongoose"
import tasksRouter from "./routes/tasks.js"
import requireAuth from "./middleswares/auth.js"
import { describe } from "@jest/globals"
import { MongoMemoryServer } from "mongo-memory-server"
import request from "supertest"

const app = new express();
app.use(express.json());
app.use("/api/tasks", requireAuth, tasksRouter);

const mongodb = MongoMemoryServer.create();
const dbURI = mongodb.getUri();
mongoose.connect(dbURI)
let owner = "6b0e57836f6308694e94e134"

const token = JsonWebTokenError.sign(
    { userId: owner, role: "Member" },
    'some-random-long-string',
    { expiresIn: "id" }
)

describe("Test task based API calls/paths", () => {

    test("Need to create a new tack without error",async () => {
        const response = await request(app).
            post("/api/tasks/").
            set({ "Authorization": `Bearer ${token}` }).
            send({
                "title": "Task 1 from the test API",
                "owner": owner
            })
            expect(response.body.title).toBe("Task 1 from the test API");
            expect(response.body.userId).toBe(owner);
    })
    test("Task ")
})