require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const citizenRoutes = require('./src/routes/citizenRoutes');
const complaintRoutes = require('./src/routes/complaintRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploads statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Swagger setup
const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'SLBFE API',
      version: '1.0.0',
      description: 'API for Sri Lanka Bureau of Foreign Employment (SLBFE)'
    },
    servers: [ { url: `http://localhost:${PORT}` } ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        }
      }
    },
    security: [ { bearerAuth: [] } ]
  },
  apis: ['./src/routes/*.js', './index.js'], // Look for swagger comments
};
const specs = swaggerJsdoc(options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// API Routes
app.use('/citizens', citizenRoutes);
app.use('/complaints', complaintRoutes);

// Base test route
app.get('/', (req, res) => res.send('SLBFE API is running. Go to /api-docs for documentation.'));

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});