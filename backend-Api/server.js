import express from"express"

const app = express();

app.get("/", (req, res) => {
    res.send("Home route");
});

app.get("/api/users", (req, res) => {
    res.json([
        { id: 1, name: "Anish" },
        { id: 2, name: "John" }
    ]);
});

app.get("/api/products", (req, res) => {
    res.json([
        { id: 101, name: "Laptop" },
        { id: 102, name: "Phone" }
    ]);
});

app.get("/admin/dashboard", (req, res) => {
    res.send("Admin dashboard");
});

app.listen(5000, () => {
    console.log("Server running on 5000");
});