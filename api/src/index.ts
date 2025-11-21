import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import type { Character, ApiResponse } from '@rpcd/types';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Data directory
const DATA_DIR = path.join(__dirname, '..', 'data', 'characters');

/**
 * GET /api/characters
 * Returns all characters
 */
app.get('/api/characters', async (req, res) => {
  try {
    const allCharactersPath = path.join(DATA_DIR, 'all-characters.json');
    const data = await fs.readFile(allCharactersPath, 'utf-8');
    const characters: Character[] = JSON.parse(data);
    
    const response: ApiResponse<Character[]> = {
      data: characters,
    };
    
    res.json(response);
  } catch (error) {
    const response: ApiResponse<Character[]> = {
      data: [],
      error: error instanceof Error ? error.message : 'Failed to load characters',
    };
    res.status(500).json(response);
  }
});

/**
 * GET /api/characters/:id
 * Returns a single character by ID
 */
app.get('/api/characters/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const characterPath = path.join(DATA_DIR, `${id}.json`);
    
    const data = await fs.readFile(characterPath, 'utf-8');
    const character: Character = JSON.parse(data);
    
    const response: ApiResponse<Character> = {
      data: character,
    };
    
    res.json(response);
  } catch (error) {
    const response: ApiResponse<Character | null> = {
      data: null,
      error: error instanceof Error && error.message.includes('ENOENT')
        ? 'Character not found'
        : 'Failed to load character',
    };
    res.status(error instanceof Error && error.message.includes('ENOENT') ? 404 : 500).json(response);
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`🚀 RPCD API server running on http://localhost:${PORT}`);
});
