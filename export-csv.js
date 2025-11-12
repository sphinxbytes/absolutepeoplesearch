#!/usr/bin/env node

/**
 * Export dorks to CSV format for easy import into tools
 */

const fs = require('fs');

// Read the categorized dorks
const categorized = JSON.parse(fs.readFileSync('/vercel/sandbox/categorized-dorks.json', 'utf8'));

// Create CSV header
const csvLines = ['Category,Dork,TLD,Type'];

// Process power dorks
categorized.power.forEach(dork => {
  const tldMatch = dork.match(/site:\.(\w+)/);
  const tld = tldMatch ? tldMatch[1] : 'all';
  
  let type = 'general';
  if (dork.includes('woocommerce')) type = 'woocommerce';
  else if (dork.includes('card') || dork.includes('cvv') || dork.includes('billing')) type = 'payment-details';
  else if (dork.includes('adyen')) type = 'adyen';
  else if (dork.includes('checkout')) type = 'checkout';
  else if (dork.includes('donate')) type = 'donation';
  else if (dork.includes('membership') || dork.includes('subscribe')) type = 'subscription';
  
  csvLines.push(`Power,"${dork}",${tld},${type}`);
});

// Process basic dorks (sample)
categorized.basic.slice(0, 100).forEach(dork => {
  csvLines.push(`Basic,"${dork}",all,basic`);
});

// Process URL-based dorks (sample)
categorized.url_based.slice(0, 100).forEach(dork => {
  csvLines.push(`URL-Based,"${dork}",all,url`);
});

// Process payment system dorks (sample)
categorized.payment_systems.slice(0, 100).forEach(dork => {
  csvLines.push(`Payment-System,"${dork}",all,payment-system`);
});

// Write CSV file
fs.writeFileSync('/vercel/sandbox/dorks-export.csv', csvLines.join('\n'));

console.log('✓ CSV export created: dorks-export.csv');
console.log(`✓ Total rows: ${csvLines.length - 1}`);
console.log('✓ Ready to import into spreadsheets or security tools');
