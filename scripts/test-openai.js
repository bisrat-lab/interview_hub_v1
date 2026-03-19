#!/usr/bin/env node

/**
 * Quick test script to verify OpenAI API key
 * Run: node scripts/test-openai.js
 */

require('dotenv').config({ path: '.env.local' });
const OpenAI = require('openai');

const apiKey = process.env.OPENAI_API_KEY;

console.log('\n🔑 OpenAI API Test\n' + '='.repeat(50) + '\n');

if (!apiKey) {
  console.error('❌ OPENAI_API_KEY not found in .env.local');
  console.log('\n📝 To fix this:');
  console.log('1. Get an API key from: https://platform.openai.com/api-keys');
  console.log('2. Add to .env.local: OPENAI_API_KEY=sk-proj-...\n');
  process.exit(1);
}

console.log('✅ API Key found:', apiKey.substring(0, 20) + '...\n');

const openai = new OpenAI({ apiKey });

async function testConnection() {
  console.log('🧪 Testing OpenAI connection...\n');

  try {
    // Test with gpt-4o-mini (cost-efficient model)
    console.log('Testing model: gpt-4o-mini...');

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'user',
          content: 'Say "Hello" in JSON format: {"message": "..."}'
        }
      ],
      temperature: 0.7,
      max_tokens: 100,
      response_format: { type: 'json_object' }
    });

    const response = completion.choices[0]?.message?.content;

    if (response) {
      console.log('✅ gpt-4o-mini - WORKS!');
      console.log('   Response:', response);
      console.log('\n🎉 SUCCESS! OpenAI is configured correctly.\n');
      console.log('📊 Cost-efficient model: gpt-4o-mini');
      console.log('💰 Pricing: ~$0.00015 per 1K input tokens, ~$0.0006 per 1K output tokens\n');
      return true;
    } else {
      console.log('❌ No response from OpenAI');
      return false;
    }
  } catch (error) {
    console.log('❌ OpenAI test failed:', error.message);

    if (error.status === 401) {
      console.log('\n⚠️  Authentication error - your API key is invalid.');
      console.log('   Please generate a new key at: https://platform.openai.com/api-keys\n');
    } else if (error.status === 429) {
      console.log('\n⚠️  Rate limit exceeded.');
      console.log('   Please wait a moment and try again.\n');
    } else if (error.status === 403) {
      console.log('\n⚠️  Permission error - check your API key permissions.\n');
    } else {
      console.log('\n⚠️  Error details:', error);
    }

    return false;
  }
}

testConnection().then((success) => {
  process.exit(success ? 0 : 1);
});
