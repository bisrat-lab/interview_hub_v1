# AI Job Prep Setup Guide - OpenAI

## Getting Your OpenAI API Key

### Step 1: Get API Key

1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in with your OpenAI account (or create one)
3. Click "Create new secret key"
4. Give it a name (e.g., "Interview Hub Dev")
5. Copy your API key (starts with `sk-proj-...` or `sk-...`)

**⚠️ Important**: Save your API key immediately - you won't be able to see it again!

### Step 2: Add to Environment Variables

Add the API key to your `.env.local` file:

```bash
# OpenAI (for AI Job Prep feature)
OPENAI_API_KEY=sk-proj-your_actual_api_key_here
```

**Security Note**: Never commit your `.env.local` file to git! It's already in `.gitignore`.

### Step 3: Test Your API Key

Run the test script to verify your API key works:

```bash
node scripts/test-openai.js
```

This will:
- ✅ Check if your API key is set
- ✅ Test connection to OpenAI
- ✅ Verify gpt-4o-mini model access
- ✅ Display a sample JSON response

**Expected Output:**
```
🔑 OpenAI API Test
==================================================

✅ API Key found: sk-proj-abcdef123456...

🧪 Testing OpenAI connection...

Testing model: gpt-4o-mini...
✅ gpt-4o-mini - WORKS!
   Response: {"message":"Hello"}

🎉 SUCCESS! OpenAI is configured correctly.

📊 Cost-efficient model: gpt-4o-mini
💰 Pricing: ~$0.00015 per 1K input tokens, ~$0.0006 per 1K output tokens
```

### Step 4: Restart Development Server

After adding the API key:

```bash
# Stop the dev server (Ctrl+C)
# Then restart
npm run dev
```

---

## Troubleshooting

### Error: "API key not found"

**Problem**: `OPENAI_API_KEY` is not in `.env.local`

**Solution**:
1. Check that `.env.local` exists in the project root
2. Verify the key name is exactly `OPENAI_API_KEY`
3. Make sure the key starts with `sk-proj-` or `sk-`
4. Restart your dev server after adding it

### Error: "401 Unauthorized" or "Invalid API key"

**Problem**: Your API key is incorrect, expired, or revoked

**Solution**:
1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Generate a new secret key
3. Update `.env.local` with the new key
4. Run test script again: `node scripts/test-openai.js`

### Error: "429 Rate limit exceeded"

**Problem**: Too many requests in a short time

**Solution**:
- **Free Tier**: Very limited requests per minute
- **Paid Tier**: Higher limits based on usage tier
- Wait a few minutes before trying again
- Consider upgrading to a paid account for higher limits
- Check your usage at: https://platform.openai.com/usage

### Error: "403 Forbidden"

**Problem**: Your API key doesn't have permission to access the model

**Solution**:
1. Check if you have billing enabled (required even for cheap models)
2. Add a payment method at: https://platform.openai.com/account/billing
3. Verify your account is in good standing
4. Make sure your organization hasn't restricted API access

### Error: "Insufficient quota"

**Problem**: You've exceeded your account's usage limit or have no credits

**Solution**:
1. Check your usage: https://platform.openai.com/usage
2. Add credits or set up automatic billing
3. Free trial credits expire after 3 months
4. Paid accounts need a positive balance

---

## API Key Security

### ✅ DO:
- Store API key in `.env.local`
- Add `.env.local` to `.gitignore` (already done)
- Use environment variables in production
- Rotate keys periodically
- Set spending limits in OpenAI dashboard
- Monitor usage regularly

### ❌ DON'T:
- Commit API keys to git
- Share API keys publicly
- Hardcode keys in source code
- Use same key across multiple projects
- Share keys in screenshots or logs
- Expose keys in client-side code

---

## Using the AI Job Prep Feature

Once your API key is configured:

### 1. Navigate to AI Job Prep
- Sign in to the application
- Click "Interview Prep" in navbar
- Select "AI Job Prep"

### 2. Fill Out the Form
- **Job Description** (required): Paste full job posting (min 50 chars)
- **Resume** (optional): Paste your resume text
- **Job Role** (optional): e.g., "Frontend Developer"
- **Years of Experience** (optional): Your years of experience

### 3. Generate Preparation
- Click "Generate AI Interview Prep"
- Wait 10-30 seconds for AI to process
- View your personalized preparation plan

### 4. Review Results

**You'll get**:
- ✅ **Extracted Skills** (8-12 key skills from job)
- ✅ **Interview Questions** (12-15 with detailed answers)
- ✅ **Coding Challenges** (3-4 practical tasks)
- ✅ **Skill Gap Analysis** (Strong/Missing/Weak areas)
- ✅ **Preparation Roadmap** (5-7 day plan)
- ✅ **Resume Questions** (5-8 questions about your projects)

### 5. Access History
- View all past sessions at `/ai/job-prep/history`
- Click any session to review
- Delete sessions you don't need

---

## Model Information

### gpt-4o-mini (Default)

**Why this model?**
- ✅ Cost-efficient: 15-60x cheaper than GPT-4
- ✅ Fast: Quick response times
- ✅ Accurate: Great for structured output
- ✅ JSON Mode: Native JSON response support

**Pricing** (as of 2024):
- Input: $0.150 per 1M tokens (~$0.00015 per request)
- Output: $0.600 per 1M tokens (~$0.0006 per request)
- **Average cost per AI job prep**: $0.001 - $0.003 (less than a penny!)

**Alternatives** (if you want to change):
```typescript
// In lib/ai/openaiService.ts
const DEFAULT_MODEL = "gpt-4o";  // More powerful, more expensive
const DEFAULT_MODEL = "gpt-4o-mini";  // Current (recommended)
```

---

## Cost Estimates

### Typical Usage

**One AI Job Prep Generation**:
- Input tokens: ~1,500 (job description + resume + prompt)
- Output tokens: ~2,500 (questions + analysis + roadmap)
- Cost: **~$0.0015 - $0.003** (less than half a penny)

**Monthly Estimates**:
- 10 generations: ~$0.015 - $0.03 (1.5-3 cents)
- 50 generations: ~$0.075 - $0.15 (7.5-15 cents)
- 100 generations: ~$0.15 - $0.30 (15-30 cents)
- 1,000 generations: ~$1.50 - $3.00 ($1.50-$3)

**Free Tier**:
- New accounts: $5 free credit (lasts 3 months)
- Enough for ~1,600 - 3,300 AI job prep sessions!

**Paid Tier**:
- Pay-as-you-go (no monthly fee)
- Only pay for what you use
- Set spending limits to control costs

---

## Best Practices

### Optimize Costs
1. **Be concise**: Shorter job descriptions = lower cost
2. **Reuse sessions**: Review past sessions instead of regenerating
3. **Set limits**: Configure spending limits in OpenAI dashboard
4. **Monitor usage**: Check https://platform.openai.com/usage regularly

### Improve Results
1. **Detailed job descriptions**: More context = better questions
2. **Include resume**: Gets personalized skill gap analysis
3. **Specify role**: Helps tailor questions to your level
4. **Review and iterate**: Use the history to track improvements

### Security
1. **Protect API key**: Never share or commit to git
2. **Rotate regularly**: Generate new keys every 3-6 months
3. **Monitor for abuse**: Check usage for unexpected spikes
4. **Use separate keys**: Dev, staging, production environments

---

## Monitoring & Limits

### Check Your Usage
1. Visit: https://platform.openai.com/usage
2. View costs by day/month
3. Track requests and tokens
4. Set up usage alerts

### Set Spending Limits
1. Go to: https://platform.openai.com/account/limits
2. Set monthly budget limit
3. Get notified when approaching limit
4. Prevents unexpected charges

### Usage Tiers
OpenAI has usage tiers that increase limits:
- **Free**: $5 credit, very limited rate
- **Tier 1**: After $5 spent, 500 RPM
- **Tier 2**: After $50 spent, 5,000 RPM
- Higher tiers available based on usage

---

## Support & Resources

### OpenAI Resources
- **API Keys**: https://platform.openai.com/api-keys
- **Usage Dashboard**: https://platform.openai.com/usage
- **Documentation**: https://platform.openai.com/docs
- **Pricing**: https://openai.com/api/pricing
- **Status Page**: https://status.openai.com

### Common Issues
1. **No billing setup**: Add payment method even for cheap models
2. **Expired free credits**: Add $5+ to continue using API
3. **Regional restrictions**: Some countries can't access OpenAI
4. **VPN issues**: Disable VPN if you get connection errors

### Getting Help
- Run test script: `node scripts/test-openai.js`
- Check browser console for detailed errors
- Review OpenAI status page for outages
- Contact OpenAI support for account issues

---

**Last Updated**: March 2025
**OpenAI SDK Version**: Latest
**Default Model**: gpt-4o-mini
