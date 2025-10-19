import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'jsr:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

app.use('*', cors());
app.use('*', logger(console.log));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// Sign Up Route
app.post('/make-server-9cc1fd33/signup', async (c) => {
  try {
    const { email, password, name } = await c.req.json();

    if (!email || !password || !name) {
      return c.json({ error: 'Missing required fields: email, password, or name' }, 400);
    }

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true,
    });

    if (error) {
      console.log('Sign up error:', error);
      return c.json({ error: `Failed to create user: ${error.message}` }, 400);
    }

    return c.json({ success: true, user: data.user });
  } catch (error) {
    console.log('Sign up exception:', error);
    return c.json({ error: `Server error during sign up: ${error}` }, 500);
  }
});

// Generate Pitch Route
app.post('/make-server-9cc1fd33/generate-pitch', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id || authError) {
      return c.json({ error: 'Unauthorized - please log in' }, 401);
    }

    const { ideaName, description, industry, targetAudience, tone } = await c.req.json();

    if (!ideaName || !description || !industry || !targetAudience || !tone) {
      return c.json({ error: 'Missing required fields for pitch generation' }, 400);
    }

    // Generate AI pitch content
    const pitch = {
      id: crypto.randomUUID(),
      userId: user.id,
      createdAt: new Date().toISOString(),
      input: {
        ideaName,
        description,
        industry,
        targetAudience,
        tone,
      },
      output: {
        startupName: ideaName,
        tagline: generateTagline(ideaName, description, tone),
        elevatorPitch: generateElevatorPitch(ideaName, description, targetAudience, tone),
        problem: generateProblem(description, industry),
        solution: generateSolution(ideaName, description),
        targetPersona: generatePersona(targetAudience, industry),
        heroText: generateHeroText(ideaName, description),
        colorPalette: generateColorPalette(industry),
        logoConcept: generateLogoConcept(ideaName, industry),
      },
    };

    return c.json({ success: true, pitch });
  } catch (error) {
    console.log('Pitch generation error:', error);
    return c.json({ error: `Failed to generate pitch: ${error}` }, 500);
  }
});

// Save Pitch Route
app.post('/make-server-9cc1fd33/save-pitch', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id || authError) {
      return c.json({ error: 'Unauthorized - please log in to save pitches' }, 401);
    }

    const { pitch } = await c.req.json();

    if (!pitch || !pitch.id) {
      return c.json({ error: 'Invalid pitch data' }, 400);
    }

    // Save to KV store with user-prefixed key
    const key = `pitch:${user.id}:${pitch.id}`;
    await kv.set(key, pitch);

    return c.json({ success: true, message: 'Pitch saved successfully' });
  } catch (error) {
    console.log('Save pitch error:', error);
    return c.json({ error: `Failed to save pitch: ${error}` }, 500);
  }
});

// Get Saved Pitches Route
app.get('/make-server-9cc1fd33/pitches', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id || authError) {
      return c.json({ error: 'Unauthorized - please log in to view pitches' }, 401);
    }

    // Get all pitches for this user
    const prefix = `pitch:${user.id}:`;
    const pitches = await kv.getByPrefix(prefix);

    // Sort by creation date (newest first)
    const sortedPitches = pitches.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return c.json({ success: true, pitches: sortedPitches });
  } catch (error) {
    console.log('Get pitches error:', error);
    return c.json({ error: `Failed to retrieve pitches: ${error}` }, 500);
  }
});

// Delete Pitch Route
app.delete('/make-server-9cc1fd33/pitches/:id', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id || authError) {
      return c.json({ error: 'Unauthorized - please log in to delete pitches' }, 401);
    }

    const pitchId = c.req.param('id');
    const key = `pitch:${user.id}:${pitchId}`;
    
    await kv.del(key);

    return c.json({ success: true, message: 'Pitch deleted successfully' });
  } catch (error) {
    console.log('Delete pitch error:', error);
    return c.json({ error: `Failed to delete pitch: ${error}` }, 500);
  }
});

// Helper functions for AI content generation
function generateTagline(name: string, description: string, tone: string): string {
  const taglines = {
    formal: `${name}: Transforming ${description.split(' ').slice(0, 3).join(' ')} with innovation`,
    fun: `${name} - Making ${description.split(' ').slice(0, 3).join(' ')} awesome!`,
    'investor-pitch': `${name}: The future of ${description.split(' ').slice(0, 3).join(' ')}`,
    creative: `${name} reimagines ${description.split(' ').slice(0, 3).join(' ')}`,
  };
  return taglines[tone as keyof typeof taglines] || `${name}: Innovation at scale`;
}

function generateElevatorPitch(name: string, description: string, audience: string, tone: string): string {
  if (tone === 'investor-pitch') {
    return `${name} is revolutionizing the market by ${description}. We serve ${audience} with a scalable, innovative solution that addresses critical pain points. Our platform combines cutting-edge technology with user-centric design to deliver measurable results and sustainable growth.`;
  } else if (tone === 'fun') {
    return `Hey! ${name} is here to shake things up! We're all about ${description}, and we're doing it for ${audience}. Think less boring, more awesome. We're making what used to be a hassle into something people actually enjoy!`;
  } else if (tone === 'creative') {
    return `Imagine a world where ${description} isn't just possible—it's effortless. That's ${name}. We've crafted an experience for ${audience} that feels less like a tool and more like magic. This is where innovation meets artistry.`;
  }
  return `${name} provides ${audience} with ${description}. Our solution combines reliability, innovation, and exceptional user experience to deliver real value in today's competitive landscape.`;
}

function generateProblem(description: string, industry: string): string {
  return `In the ${industry} sector, traditional approaches to ${description.split(' ').slice(0, 5).join(' ')} are inefficient, costly, and fail to meet modern user expectations. Customers face significant challenges including limited accessibility, poor user experience, and lack of innovative solutions.`;
}

function generateSolution(name: string, description: string): string {
  return `${name} solves this by ${description}. Our platform leverages modern technology, intuitive design, and data-driven insights to deliver a superior experience. We eliminate traditional barriers and provide users with a seamless, efficient, and delightful solution.`;
}

function generatePersona(audience: string, industry: string): string {
  return `Primary Target: ${audience} in the ${industry} industry. These are forward-thinking individuals or organizations who value innovation, efficiency, and quality. They're frustrated with existing solutions and actively seeking better alternatives. They appreciate modern design, seamless experiences, and measurable results.`;
}

function generateHeroText(name: string, description: string): string {
  return `Transform Your Vision with ${name} - ${description}`;
}

function generateColorPalette(industry: string): string[] {
  const palettes: Record<string, string[]> = {
    technology: ['#000000', '#FFD700', '#1E90FF', '#FFFFFF'],
    fashion: ['#000000', '#FFD700', '#FF69B4', '#FFFFFF'],
    healthcare: ['#000000', '#FFD700', '#4CAF50', '#FFFFFF'],
    finance: ['#000000', '#FFD700', '#2E7D32', '#FFFFFF'],
    education: ['#000000', '#FFD700', '#9C27B0', '#FFFFFF'],
    entertainment: ['#000000', '#FFD700', '#FF4500', '#FFFFFF'],
    food: ['#000000', '#FFD700', '#FF6347', '#FFFFFF'],
  };
  return palettes[industry.toLowerCase()] || ['#000000', '#FFD700', '#808080', '#FFFFFF'];
}

function generateLogoConcept(name: string, industry: string): string {
  return `Minimalist geometric design featuring ${name.charAt(0)} monogram. Style: Modern, premium, and memorable. Incorporates ${industry} elements with clean lines and sophisticated typography.`;
}

Deno.serve(app.fetch);
