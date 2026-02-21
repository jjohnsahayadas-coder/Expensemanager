import express from 'express';
import { PrismaClient } from '@prisma/client';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
console.log('Initializing Prisma with DATABASE_URL:', process.env.DATABASE_URL);
const prisma = new PrismaClient();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Transactions API
app.get('/api/transactions', async (req, res) => {
    try {
        const transactions = await prisma.transaction.findMany({
            orderBy: { date: 'desc' },
        });
        res.json(transactions);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch transactions' });
    }
});

app.post('/api/transactions', async (req, res) => {
    const { amount, type, category, date, description } = req.body;
    try {
        const transaction = await prisma.transaction.create({
            data: {
                amount,
                type,
                category,
                date: date ? new Date(date) : new Date(),
                description,
            },
        });
        res.json(transaction);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create transaction' });
    }
});

app.delete('/api/transactions/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.transaction.delete({ where: { id } });
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete transaction' });
    }
});

// Categories API
app.get('/api/categories', async (req, res) => {
    try {
        const categories = await prisma.category.findMany();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch categories' });
    }
});

app.post('/api/categories', async (req, res) => {
    const { name, icon, color, budget } = req.body;
    try {
        const category = await prisma.category.create({
            data: { name, icon, color, budget: budget || 0 },
        });
        res.json(category);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create category' });
    }
});

// Dashboard Stats API
app.get('/api/stats', async (req, res) => {
    try {
        const totals = await prisma.transaction.groupBy({
            by: ['type'],
            _sum: { amount: true },
        });

        const balance = totals.reduce((acc, curr) => {
            return curr.type === 'income' ? acc + (curr._sum.amount || 0) : acc - (curr._sum.amount || 0);
        }, 0);

        const income = totals.find(t => t.type === 'income')?._sum.amount || 0;
        const expense = totals.find(t => t.type === 'expense')?._sum.amount || 0;

        res.json({ balance, income, expense });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
