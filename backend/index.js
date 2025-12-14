// Load environment variables from .env
require('dotenv').config();

const express = require('express');
const { createClient } = require('@supabase/supabase-js');

const app = express();

// Allow JSON body parsing
app.use(express.json());

// Environment variables
const PORT = process.env.PORT || 4000;
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Safety check (very important)
if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error("❌ Supabase env variables missing");
  process.exit(1);
}

// Create Supabase client
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// Health check route
app.get('/health', (req, res) => {
  res.json({
    status: "ok",
    message: "Express, dotenv, Supabase working"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
