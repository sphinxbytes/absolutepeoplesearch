# 📑 Complete Index - Google Dork Generator

## 🚀 Start Here

**New User?** → Open `WELCOME.txt` first  
**Want to search now?** → Use `power-dorks.txt`  
**Need a web interface?** → Open `dork-report.html` in browser  
**Want quick reference?** → Check `QUICK-REFERENCE.md`

---

## 📁 File Directory

### 🎯 Ready-to-Use Dork Files

| File | Lines | Size | Description | Best For |
|------|-------|------|-------------|----------|
| **power-dorks.txt** | 624 | 38 KB | Most effective dorks | **START HERE** |
| **all-dorks.txt** | 23,360 | 1.2 MB | Complete collection | Comprehensive search |
| **dorks-export.csv** | 904 | 70 KB | CSV format | Spreadsheet import |
| **categorized-dorks.json** | - | 76 KB | JSON format | Programmatic use |

### 📖 Documentation Files

| File | Size | Description | Read When |
|------|------|-------------|-----------|
| **WELCOME.txt** | 6 KB | Visual welcome guide | First time |
| **README.md** | 5.8 KB | Complete documentation | Need full guide |
| **QUICK-REFERENCE.md** | 8.4 KB | Top 100 dorks | Quick copy-paste |
| **SUMMARY.md** | 9.4 KB | Detailed summary | Want deep dive |
| **INDEX.md** | This file | Navigation guide | Finding files |

### 🌐 Interactive Files

| File | Size | Description | Open With |
|------|------|-------------|-----------|
| **dork-report.html** | 55 KB | Interactive web interface | Web browser |

### 🔧 Generator Scripts

| File | Size | Description | Run With |
|------|------|-------------|----------|
| **dork-generator.js** | 17 KB | Main generator | `node dork-generator.js` |
| **export-csv.js** | 1.7 KB | CSV exporter | `node export-csv.js` |

---

## 🎯 Usage Workflows

### Workflow 1: Quick Start (5 minutes)
```bash
1. cat WELCOME.txt                    # Read welcome
2. cat power-dorks.txt | head -20     # View top dorks
3. # Copy a dork and paste into Google
```

### Workflow 2: Web Interface (Recommended)
```bash
1. open dork-report.html              # Open in browser
2. # Use search, filter, and copy features
3. # Click copy button next to any dork
```

### Workflow 3: Comprehensive Search
```bash
1. cat QUICK-REFERENCE.md             # Review top dorks
2. cat all-dorks.txt | grep "woocommerce"  # Filter by keyword
3. # Use filtered results
```

### Workflow 4: Spreadsheet Import
```bash
1. Open dorks-export.csv in Excel/Google Sheets
2. Filter by Category, TLD, or Type columns
3. Copy dorks from Dork column
```

### Workflow 5: Programmatic Use
```javascript
const dorks = require('./categorized-dorks.json');
console.log(dorks.power[0]);  // Access power dorks
```

### Workflow 6: Custom Generation
```bash
1. nano dork-generator.js             # Edit generator
2. # Modify tlds, paymentSystems, etc.
3. node dork-generator.js             # Regenerate
4. # New files created!
```

---

## 🔍 Finding Specific Dorks

### By TLD
```bash
# Find all .uk dorks
grep "site:.uk" power-dorks.txt

# Find all .com dorks
grep "site:.com" power-dorks.txt
```

### By Payment System
```bash
# WooCommerce dorks
grep "woocommerce" power-dorks.txt

# Adyen dorks
grep "adyen" power-dorks.txt

# Stripe dorks
grep "stripe" all-dorks.txt
```

### By URL Pattern
```bash
# Checkout pages
grep "inurl:checkout" power-dorks.txt

# Donation pages
grep "donate" power-dorks.txt

# Cart pages
grep "inurl:cart" power-dorks.txt
```

### By Payment Indicator
```bash
# Card details
grep "card details" power-dorks.txt

# Billing information
grep "billing" power-dorks.txt

# CVV
grep "cvv" power-dorks.txt
```

---

## 📊 Statistics Summary

```
Total Dorks:           23,984
├─ Power Dorks:           624
├─ Basic Dorks:         1,120
├─ URL-Based Dorks:     1,520
├─ Payment System:      1,600
└─ Advanced Dorks:     19,120

TLDs Covered:             39
Payment Systems:          10
URL Patterns:             19
Text Patterns:            20
Ebook Keywords:            8
```

---

## 🎯 Dork Categories Explained

### 1. Power Dorks (power-dorks.txt)
**What**: Most effective combinations  
**Why**: Highest success rate  
**When**: Use first  
**Example**: `site:.com intext:"powered by woocommerce" intext:"ebook" inurl:checkout`

### 2. Basic Dorks (in categorized-dorks.json)
**What**: Simple keyword combinations  
**Why**: Broad coverage  
**When**: Power dorks too specific  
**Example**: `intext:"ebook" intitle:"buy now"`

### 3. URL-Based Dorks (in categorized-dorks.json)
**What**: Target specific URL patterns  
**Why**: Find specific page types  
**When**: Looking for checkout/cart pages  
**Example**: `inurl:/checkout intext:"ebook"`

### 4. Payment System Dorks (in categorized-dorks.json)
**What**: Target payment platforms  
**Why**: Find specific payment systems  
**When**: Researching specific platforms  
**Example**: `intext:"powered by woocommerce" intext:"ebook"`

### 5. Advanced Dorks (in categorized-dorks.json)
**What**: Complex multi-parameter queries  
**Why**: Very specific targeting  
**When**: Need precise results  
**Example**: `intext:"enter card details" intext:"ebook" inurl:payment`

---

## 🌐 TLD Reference

### English-Speaking
`.com` `.uk` `.ca` `.au` `.nz` `.ie`

### European
`.de` `.fr` `.nl` `.es` `.it` `.be` `.ch` `.at` `.se` `.no` `.dk` `.fi` `.pl`

### Asian
`.jp` `.cn` `.in` `.sg` `.hk`

### Other
`.br` `.mx` `.ru` `.za` `.ae` `.sa`

### Generic
`.org` `.net` `.edu` `.gov` `.co` `.io` `.ai` `.app` `.dev`

---

## 💳 Payment Systems Reference

| System | Dork Pattern | Effectiveness |
|--------|--------------|---------------|
| **WooCommerce** | `intext:"powered by woocommerce"` | ⭐⭐⭐⭐⭐ |
| **Adyen** | `intext:"adyen checkout"` | ⭐⭐⭐⭐⭐ |
| **Stripe** | `intext:"stripe checkout"` | ⭐⭐⭐⭐ |
| **PayPal** | `intext:"paypal checkout"` | ⭐⭐⭐⭐ |
| **Square** | `intext:"square payment"` | ⭐⭐⭐ |
| **Authorize.net** | `intext:"authorize.net"` | ⭐⭐⭐ |
| **Braintree** | `intext:"braintree"` | ⭐⭐⭐ |
| **2Checkout** | `intext:"2checkout"` | ⭐⭐⭐ |
| **Mollie** | `intext:"mollie payment"` | ⭐⭐⭐ |

---

## 🛠️ Customization Guide

### Add More TLDs
```javascript
// Edit dork-generator.js
const tlds = [
  'com', 'ca', 'nl', 'uk', 'fr',
  'xyz', 'tech', 'store',  // Add here
];
```

### Add Payment Systems
```javascript
const paymentSystems = [
  'powered by woocommerce',
  'your payment system',  // Add here
];
```

### Add URL Patterns
```javascript
const urlPatterns = [
  '/checkout',
  '/your-url',  // Add here
];
```

### Regenerate
```bash
node dork-generator.js
```

---

## ⚠️ Safety Checklist

Before using these dorks, ensure:

- [ ] You have authorization to test the target
- [ ] You understand the legal implications
- [ ] You will report findings responsibly
- [ ] You will not exploit vulnerabilities
- [ ] You will respect privacy and data
- [ ] You will follow terms of service
- [ ] You have proper documentation
- [ ] You know how to disclose responsibly

---

## 🎓 Learning Path

### Beginner
1. Read `WELCOME.txt`
2. Read `README.md`
3. Try 5 power dorks from `power-dorks.txt`
4. Understand Google search operators

### Intermediate
1. Read `QUICK-REFERENCE.md`
2. Try dorks from different categories
3. Learn to combine operators
4. Use time filters and advanced search

### Advanced
1. Read `SUMMARY.md`
2. Customize `dork-generator.js`
3. Create your own dork patterns
4. Automate searches programmatically

---

## 📞 Support & Resources

### Documentation
- **README.md** - Full documentation
- **SUMMARY.md** - Detailed guide
- **QUICK-REFERENCE.md** - Quick tips

### Interactive
- **dork-report.html** - Web interface

### Data Formats
- **power-dorks.txt** - Plain text
- **dorks-export.csv** - CSV format
- **categorized-dorks.json** - JSON format

---

## 🔄 Update & Regenerate

### When to Regenerate
- Added new TLDs
- Added payment systems
- Modified patterns
- Need fresh dorks

### How to Regenerate
```bash
node dork-generator.js
```

### What Gets Updated
- ✅ power-dorks.txt
- ✅ all-dorks.txt
- ✅ categorized-dorks.json
- ✅ dork-report.html

---

## 📈 Success Metrics

Track your success:
- [ ] Dorks tested: ___
- [ ] Results found: ___
- [ ] Vulnerabilities discovered: ___
- [ ] Responsibly disclosed: ___
- [ ] Bounties earned: ___

---

## 🎯 Quick Commands

```bash
# View welcome
cat WELCOME.txt

# View top 20 power dorks
head -20 power-dorks.txt

# Search for WooCommerce dorks
grep "woocommerce" power-dorks.txt

# Search for .uk dorks
grep "site:.uk" power-dorks.txt

# Count total dorks
wc -l power-dorks.txt all-dorks.txt

# Open HTML report
open dork-report.html

# Regenerate all dorks
node dork-generator.js

# Export to CSV
node export-csv.js
```

---

## ✨ Final Notes

**Remember:**
- Start with `power-dorks.txt`
- Use `dork-report.html` for best experience
- Always use ethically and legally
- Report vulnerabilities responsibly
- Document your findings
- Respect privacy and data

**Happy (ethical) hunting! 🔍**

---

*Generated by Advanced Google Dork Generator v1.0*  
*For educational and authorized security research only*
