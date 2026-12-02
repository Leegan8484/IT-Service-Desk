
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Server configuration
const PORT = process.env.PORT || 5000;

// Temporary storage
let tickets = [];

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        message: "IT Service Desk Backend is running"
    });
});

// Get all tickets
app.get("/api/tickets", (req, res) => {

    res.status(200).json({
        success: true,
        count: tickets.length,
        data: tickets
    });

});

// Create new ticket
app.post("/api/tickets", (req, res) => {

    const {
        employee,
        email,
        category,
        priority,
        title,
        description
    } = req.body;

    if (
        !employee ||
        !email ||
        !category ||
        !priority ||
        !title ||
        !description
    ) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const validPriorities = [
        "Low",
        "Medium",
        "High",
        "Critical"
    ];

    if (!validPriorities.includes(priority)) {
        return res.status(400).json({
            success: false,
            message: "Invalid priority"
        });
    }

    const ticket = {
        id: "INC-" + Date.now() + "-" +
            Math.floor(Math.random() * 1000),
        employee,
        email,
        category,
        priority,
        title,
        description,
        status: "Open",
        createdAt: new Date().toISOString()
    };

    tickets.push(ticket);

    res.status(201).json({
        success: true,
        message: "Ticket created successfully",
        data: ticket
    });

});

// Update ticket status
app.put("/api/tickets/:id", (req, res) => {

    const ticketId = req.params.id;
    const { status } = req.body;

    const validStatuses = [
        "Open",
        "In Progress",
        "Resolved"
    ];

    if (!validStatuses.includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid ticket status"
        });
    }

    const ticket = tickets.find(
        t => t.id === ticketId
    );

    if (!ticket) {
        return res.status(404).json({
            success: false,
            message: "Ticket not found"
        });
    }

    ticket.status = status;
    ticket.updatedAt = new Date().toISOString();

    res.status(200).json({
        success: true,
        message: "Ticket status updated successfully",
        data: ticket
    });

});

// Delete ticket
app.delete("/api/tickets/:id", (req, res) => {

    const ticketId = req.params.id;

    const ticketIndex = tickets.findIndex(
        t => t.id === ticketId
    );

    if (ticketIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Ticket not found"
        });
    }

    tickets.splice(ticketIndex, 1);

    res.status(200).json({
        success: true,
        message: "Ticket deleted successfully"
    });

});

// Invalid endpoint
app.use((req, res) => {

    res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });

});

// Global error handler
app.use((err, req, res, next) => {

    console.error(err.stack);

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });

});

// Start server
app.listen(PORT, "0.0.0.0", () => {

    console.log(
        `IT Service Desk Backend running on port ${PORT}`
    );

});
