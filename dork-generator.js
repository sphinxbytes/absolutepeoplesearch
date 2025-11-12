#!/usr/bin/env node

/**
 * Advanced Google Dork Generator for Ebook Payment Pages
 * Generates powerful search queries across multiple TLDs
 */

// Comprehensive list of TLDs
const tlds = [
  'com', 'ca', 'nl', 'uk', 'fr', 'de', 'au', 'in', 'br', 'es', 
  'it', 'ru', 'jp', 'cn', 'mx', 'se', 'no', 'dk', 'fi', 'pl',
  'be', 'ch', 'at', 'ie', 'nz', 'sg', 'hk', 'za', 'ae', 'sa',
  'org', 'net', 'edu', 'gov', 'co', 'io', 'ai', 'app', 'dev'
];

// Payment-related URL patterns
const urlPatterns = [
  '/checkout',
  '/cart',
  '/donate',
  '/subscribe',
  '/membership',
  '/payment',
  '/billing',
  '/order',
  '/purchase',
  'donate-now.html',
  'checkout.html',
  'payment.html',
  '/wc-checkout',
  '/shop/checkout',
  '/store/cart',
  'wp-content/plugins/woocommerce',
  '/pay-now',
  '/secure-payment',
  '/complete-order'
];

// Payment system indicators
const paymentSystems = [
  'powered by woocommerce',
  'woocommerce',
  'stripe checkout',
  'paypal checkout',
  'adyen checkout',
  'square payment',
  'authorize.net',
  'braintree',
  '2checkout',
  'mollie payment'
];

// Payment-related text patterns
const textPatterns = [
  'enter card details',
  'secure payment',
  'billing information',
  'payment information',
  'credit card',
  'debit card',
  'card number',
  'cvv',
  'expiry date',
  'proceed to payment',
  'complete purchase',
  'secure checkout',
  'instant download',
  'add to cart',
  'buy now',
  'purchase now',
  'checkout now',
  'pay securely',
  'encrypted payment',
  'ssl secure'
];

// Ebook-related keywords
const ebookKeywords = [
  'ebook',
  'e-book',
  'digital book',
  'PDF',
  'epub',
  'kindle book',
  'audiobook',
  'digital download'
];

// Title patterns
const titlePatterns = [
  'buy now',
  'add to cart',
  'checkout',
  'purchase',
  'buy ebook',
  'purchase ebook',
  'buy membership',
  'paid plan',
  'premium access',
  'instant access'
];

// Generate basic dorks
function generateBasicDorks() {
  const dorks = [];
  
  ebookKeywords.forEach(keyword => {
    titlePatterns.forEach(title => {
      dorks.push(`intext:"${keyword}" intitle:"${title}"`);
    });
  });
  
  return dorks;
}

// Generate URL-based dorks
function generateUrlDorks() {
  const dorks = [];
  
  urlPatterns.forEach(url => {
    ebookKeywords.forEach(keyword => {
      dorks.push(`inurl:${url} intext:"${keyword}"`);
    });
  });
  
  return dorks;
}

// Generate payment system dorks
function generatePaymentSystemDorks() {
  const dorks = [];
  
  paymentSystems.forEach(system => {
    ebookKeywords.forEach(keyword => {
      dorks.push(`intext:"${system}" intext:"${keyword}"`);
      dorks.push(`intext:"${system}" intext:"${keyword}" intitle:"checkout"`);
    });
  });
  
  return dorks;
}

// Generate advanced combination dorks
function generateAdvancedDorks() {
  const dorks = [];
  
  // Combine payment text with ebook keywords
  textPatterns.forEach(text => {
    ebookKeywords.forEach(keyword => {
      dorks.push(`intext:"${text}" intext:"${keyword}"`);
    });
  });
  
  // Triple combinations
  ebookKeywords.forEach(keyword => {
    dorks.push(`intext:"${keyword}" intext:"secure payment" intitle:"checkout"`);
    dorks.push(`intext:"${keyword}" intext:"billing information" inurl:checkout`);
    dorks.push(`intext:"${keyword}" intext:"enter card details" inurl:payment`);
    dorks.push(`intext:"${keyword}" intext:"proceed to payment" intitle:"buy"`);
  });
  
  return dorks;
}

// Generate TLD-specific dorks
function generateTldDorks(baseDork, tld) {
  return `site:.${tld} ${baseDork}`;
}

// Generate all dorks with TLD variations
function generateAllDorks() {
  const allBaseDorks = [
    ...generateBasicDorks(),
    ...generateUrlDorks(),
    ...generatePaymentSystemDorks(),
    ...generateAdvancedDorks()
  ];
  
  // Remove duplicates
  const uniqueBaseDorks = [...new Set(allBaseDorks)];
  
  const allDorks = [];
  
  // Generate without TLD restriction
  uniqueBaseDorks.forEach(dork => {
    allDorks.push(dork);
  });
  
  // Generate with each TLD
  tlds.forEach(tld => {
    uniqueBaseDorks.forEach(dork => {
      allDorks.push(generateTldDorks(dork, tld));
    });
  });
  
  return allDorks;
}

// Generate power dorks (most effective combinations)
function generatePowerDorks() {
  const powerDorks = [];
  
  tlds.forEach(tld => {
    // WooCommerce specific
    powerDorks.push(`site:.${tld} intext:"powered by woocommerce" intext:"ebook" inurl:checkout`);
    powerDorks.push(`site:.${tld} inurl:wp-content intext:"ebook" intext:"add to cart"`);
    powerDorks.push(`site:.${tld} intext:"woocommerce" intext:"digital book" intitle:"checkout"`);
    
    // Payment page specific
    powerDorks.push(`site:.${tld} inurl:donate-now.html intext:"ebook"`);
    powerDorks.push(`site:.${tld} intext:"enter card details" intext:"ebook" inurl:payment`);
    powerDorks.push(`site:.${tld} intext:"billing information" intext:"ebook" intitle:"checkout"`);
    powerDorks.push(`site:.${tld} intext:"secure payment" intext:"ebook" inurl:cart`);
    powerDorks.push(`site:.${tld} intext:"adyen checkout" intext:"ebook"`);
    powerDorks.push(`site:.${tld} intext:"proceed to payment" intext:"digital book"`);
    
    // Membership/subscription
    powerDorks.push(`site:.${tld} inurl:membership intext:"ebook" intitle:"subscribe"`);
    powerDorks.push(`site:.${tld} inurl:subscribe intext:"ebook" intext:"payment"`);
    
    // Instant download with payment
    powerDorks.push(`site:.${tld} intext:"instant download" intext:"ebook" intitle:"buy now"`);
    powerDorks.push(`site:.${tld} intext:"secure checkout" intext:"ebook" inurl:checkout`);
    
    // Card details specific
    powerDorks.push(`site:.${tld} intext:"card number" intext:"ebook"`);
    powerDorks.push(`site:.${tld} intext:"cvv" intext:"ebook" inurl:payment`);
    powerDorks.push(`site:.${tld} intext:"credit card" intext:"digital book" intitle:"checkout"`);
  });
  
  return powerDorks;
}

// Main execution
function main() {
  console.log('='.repeat(80));
  console.log('ADVANCED GOOGLE DORK GENERATOR FOR EBOOK PAYMENT PAGES');
  console.log('='.repeat(80));
  console.log();
  
  const allDorks = generateAllDorks();
  const powerDorks = generatePowerDorks();
  
  console.log(`Total Base Dorks Generated: ${allDorks.length}`);
  console.log(`Total Power Dorks Generated: ${powerDorks.length}`);
  console.log(`Total TLDs Covered: ${tlds.length}`);
  console.log();
  
  // Save to files
  const fs = require('fs');
  
  // Save all dorks
  fs.writeFileSync('/vercel/sandbox/all-dorks.txt', allDorks.join('\n'));
  console.log('✓ All dorks saved to: all-dorks.txt');
  
  // Save power dorks
  fs.writeFileSync('/vercel/sandbox/power-dorks.txt', powerDorks.join('\n'));
  console.log('✓ Power dorks saved to: power-dorks.txt');
  
  // Save categorized dorks
  const categorized = {
    basic: generateBasicDorks(),
    url_based: generateUrlDorks(),
    payment_systems: generatePaymentSystemDorks(),
    advanced: generateAdvancedDorks(),
    power: powerDorks
  };
  
  fs.writeFileSync('/vercel/sandbox/categorized-dorks.json', JSON.stringify(categorized, null, 2));
  console.log('✓ Categorized dorks saved to: categorized-dorks.json');
  
  // Generate HTML report
  generateHtmlReport(categorized, tlds);
  console.log('✓ HTML report saved to: dork-report.html');
  
  console.log();
  console.log('='.repeat(80));
  console.log('SAMPLE POWER DORKS (First 20):');
  console.log('='.repeat(80));
  powerDorks.slice(0, 20).forEach((dork, index) => {
    console.log(`${index + 1}. ${dork}`);
  });
  
  console.log();
  console.log('Use these dorks responsibly and ethically!');
}

// Generate HTML report
function generateHtmlReport(categorized, tlds) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Google Dork Generator - Ebook Payment Pages</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 20px;
            color: #333;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 10px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }
        .header h1 {
            font-size: 2.5em;
            margin-bottom: 10px;
        }
        .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            padding: 30px;
            background: #f8f9fa;
        }
        .stat-card {
            background: white;
            padding: 20px;
            border-radius: 8px;
            text-align: center;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .stat-number {
            font-size: 2.5em;
            font-weight: bold;
            color: #667eea;
        }
        .stat-label {
            color: #666;
            margin-top: 5px;
        }
        .content {
            padding: 30px;
        }
        .category {
            margin-bottom: 40px;
        }
        .category h2 {
            color: #667eea;
            margin-bottom: 15px;
            padding-bottom: 10px;
            border-bottom: 2px solid #667eea;
        }
        .dork-list {
            background: #f8f9fa;
            border-radius: 8px;
            padding: 20px;
            max-height: 400px;
            overflow-y: auto;
        }
        .dork-item {
            background: white;
            padding: 12px;
            margin-bottom: 10px;
            border-radius: 5px;
            border-left: 4px solid #667eea;
            font-family: 'Courier New', monospace;
            font-size: 0.9em;
            word-break: break-all;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .copy-btn {
            background: #667eea;
            color: white;
            border: none;
            padding: 5px 15px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 0.8em;
            margin-left: 10px;
            flex-shrink: 0;
        }
        .copy-btn:hover {
            background: #764ba2;
        }
        .tld-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
            gap: 10px;
            margin-top: 15px;
        }
        .tld-badge {
            background: #667eea;
            color: white;
            padding: 8px;
            border-radius: 5px;
            text-align: center;
            font-weight: bold;
        }
        .warning {
            background: #fff3cd;
            border: 1px solid #ffc107;
            color: #856404;
            padding: 15px;
            border-radius: 8px;
            margin: 20px 0;
        }
        .search-box {
            margin: 20px 0;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 8px;
        }
        .search-box input {
            width: 100%;
            padding: 12px;
            border: 2px solid #667eea;
            border-radius: 5px;
            font-size: 1em;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🔍 Google Dork Generator</h1>
            <p>Advanced Search Queries for Ebook Payment Pages</p>
        </div>
        
        <div class="stats">
            <div class="stat-card">
                <div class="stat-number">${categorized.power.length}</div>
                <div class="stat-label">Power Dorks</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${categorized.basic.length + categorized.url_based.length + categorized.payment_systems.length + categorized.advanced.length}</div>
                <div class="stat-label">Base Dorks</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${tlds.length}</div>
                <div class="stat-label">TLDs Covered</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${categorized.power.length + categorized.basic.length + categorized.url_based.length + categorized.payment_systems.length + categorized.advanced.length}</div>
                <div class="stat-label">Total Queries</div>
            </div>
        </div>
        
        <div class="content">
            <div class="warning">
                <strong>⚠️ Ethical Use Only:</strong> These dorks are for security research, penetration testing with permission, and educational purposes only. Unauthorized access or exploitation is illegal.
            </div>
            
            <div class="search-box">
                <input type="text" id="searchInput" placeholder="Search dorks..." onkeyup="filterDorks()">
            </div>
            
            <div class="category">
                <h2>🎯 Power Dorks (Most Effective)</h2>
                <div class="dork-list" id="power-dorks">
                    ${categorized.power.slice(0, 50).map(dork => `
                        <div class="dork-item">
                            <span>${dork}</span>
                            <button class="copy-btn" onclick="copyToClipboard('${dork.replace(/'/g, "\\'")}')">Copy</button>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="category">
                <h2>📝 Basic Dorks</h2>
                <div class="dork-list">
                    ${categorized.basic.slice(0, 30).map(dork => `
                        <div class="dork-item">
                            <span>${dork}</span>
                            <button class="copy-btn" onclick="copyToClipboard('${dork.replace(/'/g, "\\'")}')">Copy</button>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="category">
                <h2>🔗 URL-Based Dorks</h2>
                <div class="dork-list">
                    ${categorized.url_based.slice(0, 30).map(dork => `
                        <div class="dork-item">
                            <span>${dork}</span>
                            <button class="copy-btn" onclick="copyToClipboard('${dork.replace(/'/g, "\\'")}')">Copy</button>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="category">
                <h2>💳 Payment System Dorks</h2>
                <div class="dork-list">
                    ${categorized.payment_systems.slice(0, 30).map(dork => `
                        <div class="dork-item">
                            <span>${dork}</span>
                            <button class="copy-btn" onclick="copyToClipboard('${dork.replace(/'/g, "\\'")}')">Copy</button>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="category">
                <h2>🌐 Supported TLDs</h2>
                <div class="tld-grid">
                    ${tlds.map(tld => `<div class="tld-badge">.${tld}</div>`).join('')}
                </div>
            </div>
        </div>
    </div>
    
    <script>
        function copyToClipboard(text) {
            navigator.clipboard.writeText(text).then(() => {
                alert('Dork copied to clipboard!');
            });
        }
        
        function filterDorks() {
            const input = document.getElementById('searchInput');
            const filter = input.value.toLowerCase();
            const dorkLists = document.querySelectorAll('.dork-list');
            
            dorkLists.forEach(list => {
                const items = list.getElementsByClassName('dork-item');
                Array.from(items).forEach(item => {
                    const text = item.textContent || item.innerText;
                    if (text.toLowerCase().indexOf(filter) > -1) {
                        item.style.display = '';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        }
    </script>
</body>
</html>`;
  
  require('fs').writeFileSync('/vercel/sandbox/dork-report.html', html);
}

// Run the generator
main();
