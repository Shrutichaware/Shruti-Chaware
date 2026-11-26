import crypto from 'crypto';
import dotenv from 'dotenv';
import express, {type Request, type Response} from 'express';
import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';
import {fileURLToPath} from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

const dataDir = path.resolve(__dirname, 'data');
const inquiriesFile = path.resolve(dataDir, 'contact_inquiries.json');
const MAX_STORED_INQUIRIES = 100;
const inMemoryInquiries: ContactInquiry[] = [];

function ensureDataDir(): void {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, {recursive: true});
  }
}

function saveInquirySafely(entry: ContactInquiry): void {
  inMemoryInquiries.unshift(entry);
  if (inMemoryInquiries.length > MAX_STORED_INQUIRIES) {
    inMemoryInquiries.length = MAX_STORED_INQUIRIES;
  }

  try {
    ensureDataDir();
    if (!inquiriesFile.startsWith(dataDir + path.sep)) {
      return;
    }
    let existing: ContactInquiry[] = [];
    if (fs.existsSync(inquiriesFile)) {
      const raw = fs.readFileSync(inquiriesFile, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed.slice(0, MAX_STORED_INQUIRIES - 1);
      }
    }
    fs.writeFileSync(inquiriesFile, JSON.stringify([entry, ...existing], null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to persist contact inquiry:', err);
  }
}

function validateEmail(email: string): boolean {
  if (email.length > 160) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

async function createApp(): Promise<express.Express> {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({limit: '64kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({status: 'ok'});
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({success: false, error: 'Invalid request payload.'});
      return;
    }

    const name = sanitizeText(body.name, 100);
    const email = sanitizeText(body.email, 160);
    const subject = sanitizeText(body.subject, 150);
    const message = sanitizeText(body.message, 3000);

    if (name.length < 2) {
      res.status(400).json({success: false, error: 'Please enter your full name (at least 2 characters).'});
      return;
    }
    if (!validateEmail(email)) {
      res.status(400).json({success: false, error: 'Please provide a valid email address.'});
      return;
    }
    if (subject.length < 2) {
      res.status(400).json({success: false, error: 'Please enter a subject (at least 2 characters).'});
      return;
    }
    if (message.length < 10) {
      res.status(400).json({success: false, error: 'Please enter a message of at least 10 characters.'});
      return;
    }

    const inquiry: ContactInquiry = {
      id: crypto.randomUUID(),
      name,
      email,
      subject,
      message,
      submittedAt: new Date().toISOString(),
    };

    saveInquirySafely(inquiry);

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out. Your message has been received and Shruti will respond shortly.',
      id: inquiry.id,
      submittedAt: inquiry.submittedAt,
    });
  });

  app.get('/api/resume', (_req: Request, res: Response) => {
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="Shruti_Chaware_Data_Analyst_Resume.pdf"');
    res.setHeader('Cache-Control', 'no-store');

    const doc = new PDFDocument({
      size: 'A4',
      margin: 44,
      info: {
        Title: 'Shruti Chaware - Data Analyst Resume',
        Author: 'Shruti Chaware',
        Subject: 'Data Analyst | Business Analyst | Power BI Developer',
      },
    });

    doc.pipe(res);

    const accent = '#1D4ED8';
    const dark = '#0F172A';
    const muted = '#475569';
    const border = '#CBD5E1';

    const drawSectionTitle = (title: string) => {
      doc.moveDown(0.55);
      doc.font('Helvetica-Bold').fontSize(11).fillColor(accent).text(title.toUpperCase());
      const y = doc.y + 2;
      doc.moveTo(44, y).lineTo(551, y).lineWidth(0.75).strokeColor(border).stroke();
      doc.moveDown(0.35);
    };

    // Header
    doc.font('Helvetica-Bold').fontSize(20).fillColor(dark).text('SHRUTI CHAWARE');
    doc.font('Helvetica-Bold').fontSize(10.5).fillColor(accent).text('Data Analyst  |  Business Analyst  |  Power BI Developer');
    doc.moveDown(0.2);
    doc
      .font('Helvetica')
      .fontSize(9)
      .fillColor(muted)
      .text(
        'Preferred Location: Pune, Maharashtra, India   |   Email: shrutichaware100@gmail.com\nLinkedIn: linkedin.com/in/shruti-chaware2004   |   GitHub: github.com/Shrutichaware',
      );

    // Professional Summary
    drawSectionTitle('Professional Summary');
    doc
      .font('Helvetica')
      .fontSize(9.5)
      .fillColor(dark)
      .lineGap(2)
      .text(
        'Motivated and detail-oriented Computer Science Engineering graduate with a strong interest in Data Analytics and Business Intelligence. Skilled in Excel, SQL, Power BI, and Python, with hands-on training experience in data cleaning, exploratory data analysis, dashboard development, and business reporting. Passionate about identifying trends, solving business problems, and supporting data-driven decision-making.',
      );

    // Technical Skills
    drawSectionTitle('Technical Skills');
    const skillRows: Array<[string, string]> = [
      ['Programming & Query:', 'SQL, Python, Pandas, NumPy'],
      ['BI & Visualization:', 'Power BI, DAX, Power Query, Matplotlib, KPI Dashboards'],
      ['Microsoft Excel:', 'Pivot Tables, VLOOKUP, XLOOKUP, INDEX-MATCH, Conditional Formatting, Charts, Data Validation'],
      ['Databases:', 'MySQL, SQL Server'],
      ['Data Analysis:', 'Data Cleaning, Data Transformation, Exploratory Data Analysis (EDA), Statistical Analysis, Trend Analysis'],
      ['Tools & Platforms:', 'Jupyter Notebook, Git, GitHub, MS Office'],
    ];
    skillRows.forEach(([label, items]) => {
      doc
        .font('Helvetica-Bold')
        .fontSize(9)
        .fillColor(dark)
        .text(`${label} `, {continued: true})
        .font('Helvetica')
        .fillColor(muted)
        .text(items);
    });

    // Training & Experience
    drawSectionTitle('Training & Experience');
    doc
      .font('Helvetica-Bold')
      .fontSize(10)
      .fillColor(dark)
      .text('Data Scientist — Training & Experience', {continued: true})
      .font('Helvetica')
      .fillColor(muted)
      .text('  |  Speedup Infotech  (May 2026 – Present)');
    doc.moveDown(0.2);
    const responsibilities = [
      'Collect, clean, transform, and analyze structured business datasets to support reporting and decision-making.',
      'Write SQL queries using joins, subqueries, aggregate functions, and filters to extract business data.',
      'Use Python (Pandas, NumPy) for data manipulation, cleaning, and exploratory data analysis.',
      'Develop and maintain interactive Power BI dashboards to track business performance and KPIs.',
      'Perform data validation and quality checks to ensure accuracy and consistency of reports.',
      'Prepare business reports in Excel using Pivot Tables, lookup functions, and charts.',
      'Identify business trends and performance gaps, collaborating with teams to deliver actionable insights.',
    ];
    responsibilities.forEach((item) => {
      doc.font('Helvetica').fontSize(9).fillColor(dark).text(`•  ${item}`, {indent: 8, lineGap: 1.5});
    });

    // Projects
    drawSectionTitle('Analytical Projects');
    doc
      .font('Helvetica-Bold')
      .fontSize(9.5)
      .fillColor(dark)
      .text('HR Analytics Dashboard', {continued: true})
      .font('Helvetica')
      .fillColor(muted)
      .text('  |  Excel, Power BI');
    doc
      .font('Helvetica')
      .fontSize(9)
      .fillColor(dark)
      .text(
        'Developed an HR Analytics Dashboard to analyze employee data, workforce trends, attrition patterns, employee performance monitoring, and departmental HR KPIs through interactive visualizations.',
        {indent: 8, lineGap: 1.5},
      );
    doc.moveDown(0.3);
    doc
      .font('Helvetica-Bold')
      .fontSize(9.5)
      .fillColor(dark)
      .text('E-Commerce Sales Analysis Dashboard', {continued: true})
      .font('Helvetica')
      .fillColor(muted)
      .text('  |  Excel, SQL, Power BI');
    doc
      .font('Helvetica')
      .fontSize(9)
      .fillColor(dark)
      .text(
        'Developed an E-Commerce Sales Analysis Dashboard to analyze sales performance, identify top-selling products, monitor business KPIs, and evaluate category-wise and high-revenue business segments.',
        {indent: 8, lineGap: 1.5},
      );

    // Education
    drawSectionTitle('Education');
    doc
      .font('Helvetica-Bold')
      .fontSize(9.5)
      .fillColor(dark)
      .text('Bachelor of Engineering (B.E.) – Computer Science and Engineering', {continued: true})
      .font('Helvetica')
      .fillColor(muted)
      .text('  (2022–2026)  |  CGPA: 7.5 / 10');
    doc
      .font('Helvetica')
      .fontSize(9)
      .fillColor(muted)
      .text('Prof. Ram Meghe College of Engineering and Management, Amravati, Maharashtra');
    doc.moveDown(0.25);
    doc
      .font('Helvetica-Bold')
      .fontSize(9.5)
      .fillColor(dark)
      .text('Higher Secondary Certificate (HSC)', {continued: true})
      .font('Helvetica')
      .fillColor(muted)
      .text('  (2021–2022)  |  Percentage: 80.64%');
    doc.font('Helvetica').fontSize(9).fillColor(muted).text('Ekta Junior College, Maharashtra');

    // Career Focus
    drawSectionTitle('Target Roles');
    doc
      .font('Helvetica')
      .fontSize(9)
      .fillColor(dark)
      .text('Data Analyst  ·  Business Analyst  ·  MIS Executive  ·  Power BI Developer  ·  SQL & Python Data Analyst');

    doc.end();
  });

  if (!IS_PRODUCTION) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  return app;
}

createApp()
  .then((app) => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Portfolio server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
