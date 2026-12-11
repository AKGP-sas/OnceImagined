import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  STUDIO_INFO,
  SERVICES,
  PORTFOLIO_PROJECTS,
  TEAM_MEMBERS,
  CLIENT_REVIEWS
} from './data/studio.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const INQUIRIES_FILE = path.join(__dirname, 'data', 'inquiries.json');

function readInquiries() {
  try {
    if (!fs.existsSync(INQUIRIES_FILE)) return [];
    return JSON.parse(fs.readFileSync(INQUIRIES_FILE, 'utf-8'));
  } catch {
    return [];
  }
}

function writeInquiries(list) {
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(list, null, 2), 'utf-8');
}

export function createApiRouter() {
  const router = express.Router();
  router.use(cors());
  router.use(express.json());

  router.get('/health', (_req, res) => {
    res.json({ status: 'ok', studio: STUDIO_INFO.name, timestamp: new Date().toISOString() });
  });

  router.get('/studio', (_req, res) => {
    res.json({
      info: STUDIO_INFO,
      services: SERVICES,
      team: TEAM_MEMBERS,
      reviews: CLIENT_REVIEWS
    });
  });

  router.get('/projects', (req, res) => {
    const { category } = req.query;
    if (category && category !== 'All') {
      return res.json(
        PORTFOLIO_PROJECTS.filter((p) => p.category.toLowerCase() === String(category).toLowerCase())
      );
    }
    return res.json(PORTFOLIO_PROJECTS);
  });

  router.post('/contact', (req, res) => {
    const { name, email, service, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Please fill in your name, email, and project message.' });
    }
    const inquiries = readInquiries();
    const entry = {
      id: `inq_${Date.now()}`,
      name,
      email,
      service: service || 'Web & Design',
      message,
      createdAt: new Date().toISOString()
    };
    inquiries.push(entry);
    writeInquiries(inquiries);
    return res.status(201).json({
      message: `Thanks ${name}! Your message has been received by ${STUDIO_INFO.name}.`,
      inquiry: entry
    });
  });

  return router;
}

export function createApiApp() {
  const apiApp = express();
  apiApp.use(createApiRouter());
  return apiApp;
}

export function createApp() {
  const app = express();
  app.use('/api', createApiRouter());

  const clientDist = path.join(__dirname, '..', 'client', 'dist');
  if (fs.existsSync(clientDist)) {
    app.use(express.static(clientDist));
    app.use((_req, res) => {
      res.sendFile(path.join(clientDist, 'index.html'));
    });
  }

  return app;
}
