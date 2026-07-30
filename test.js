require('dotenv').config();

const {
  BedrockRuntimeClient,
  InvokeModelCommand
} = require('@aws-sdk/client-bedrock-runtime');

const client = new BedrockRuntimeClient({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId:     process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
  }
});

async function test() {
  console.log('Testing AWS Bedrock...');
  console.log('Region:', process.env.AWS_REGION);
  console.log('Model:', process.env.AWS_MODEL_ID);

  const payload = {
    anthropic_version: 'bedrock-2023-05-31',
    max_tokens: 100,
    messages: [{
      role:    'user',
      content: 'Say hello in one sentence.'
    }]
  };

  const command = new InvokeModelCommand({
    modelId:     process.env.AWS_MODEL_ID,
    contentType: 'application/json',
    accept:      'application/json',
    body:        JSON.stringify(payload)
  });

  const response = await client.send(command);
  const result   = JSON.parse(new TextDecoder().decode(response.body));
  console.log('✅ Success!');
  console.log('Response:', result.content[0].text);
}

test().catch(err => {
  console.error('❌ Error:', err.message);
  console.error('Code:', err.name);
});