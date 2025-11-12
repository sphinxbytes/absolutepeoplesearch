# 🔍 Advanced Google Dork Generator for Ebook Payment Pages

A comprehensive tool that generates powerful Google search queries (dorks) to find ebook payment pages across all major TLDs.

## 📊 Statistics

- **624 Power Dorks** - Most effective combinations
- **23,360 Total Base Dorks** - Comprehensive coverage
- **39 TLDs Covered** - Global reach
- **Multiple Payment Systems** - WooCommerce, Stripe, PayPal, Adyen, and more

## 🎯 What This Tool Does

This generator creates advanced Google search queries that combine:
- **Ebook keywords**: ebook, e-book, digital book, PDF, epub, kindle book, audiobook
- **Payment indicators**: checkout, cart, billing, payment, donate
- **Payment systems**: WooCommerce, Stripe, PayPal, Adyen, Square, etc.
- **Payment text**: "enter card details", "billing information", "secure payment", "proceed to payment"
- **All major TLDs**: .com, .ca, .nl, .uk, .fr, .de, .au, .in, .br, .es, .it, .ru, .jp, .cn, and 25+ more

## 📁 Generated Files

1. **power-dorks.txt** - 624 most effective dork combinations
2. **all-dorks.txt** - 23,360 comprehensive dork queries
3. **categorized-dorks.json** - Organized by category (JSON format)
4. **dork-report.html** - Interactive HTML report with search and copy features

## 🚀 Usage

### Run the Generator

```bash
node dork-generator.js
```

### Use the Dorks

1. **Copy a dork** from any of the generated files
2. **Paste into Google** search
3. **Review results** for ebook payment pages

### Example Power Dorks

```
site:.com intext:"powered by woocommerce" intext:"ebook" inurl:checkout
site:.uk intext:"enter card details" intext:"ebook" inurl:payment
site:.fr intext:"billing information" intext:"ebook" intitle:"checkout"
site:.de intext:"adyen checkout" intext:"ebook"
site:.ca inurl:wp-content intext:"ebook" intext:"add to cart"
site:.nl intext:"proceed to payment" intext:"digital book"
site:.au intext:"secure checkout" intext:"ebook" inurl:checkout
site:.in intext:"card number" intext:"ebook"
```

## 🎨 Interactive HTML Report

Open `dork-report.html` in your browser for:
- ✅ Beautiful, responsive interface
- ✅ Search/filter functionality
- ✅ One-click copy to clipboard
- ✅ Categorized dork lists
- ✅ Statistics dashboard
- ✅ All 39 TLDs displayed

## 📋 Dork Categories

### 1. Power Dorks (Most Effective)
Combines multiple indicators for maximum precision:
- WooCommerce + ebook + checkout
- Payment text + ebook + payment URLs
- Card details + ebook + specific TLDs

### 2. Basic Dorks
Simple combinations:
- `intext:"ebook" intitle:"buy now"`
- `intext:"digital book" intitle:"add to cart"`
- `intext:"PDF" intitle:"checkout"`

### 3. URL-Based Dorks
Target specific URL patterns:
- `inurl:/checkout intext:"ebook"`
- `inurl:donate-now.html intext:"ebook"`
- `inurl:wp-content intext:"ebook"`

### 4. Payment System Dorks
Target specific payment platforms:
- `intext:"powered by woocommerce" intext:"ebook"`
- `intext:"stripe checkout" intext:"ebook"`
- `intext:"adyen checkout" intext:"ebook"`

### 5. Advanced Dorks
Complex multi-parameter queries:
- `intext:"enter card details" intext:"ebook" inurl:payment`
- `intext:"billing information" intext:"ebook" intitle:"checkout"`
- `intext:"proceed to payment" intext:"digital book"`

## 🌐 Supported TLDs

```
.com  .ca   .nl   .uk   .fr   .de   .au   .in   .br   .es
.it   .ru   .jp   .cn   .mx   .se   .no   .dk   .fi   .pl
.be   .ch   .at   .ie   .nz   .sg   .hk   .za   .ae   .sa
.org  .net  .edu  .gov  .co   .io   .ai   .app  .dev
```

## 🔧 Customization

Edit `dork-generator.js` to add:
- More TLDs
- Additional payment systems
- Custom URL patterns
- New text patterns
- Different ebook keywords

### Key Arrays to Modify:

```javascript
const tlds = ['com', 'ca', 'nl', ...]; // Add more TLDs
const paymentSystems = ['woocommerce', ...]; // Add payment platforms
const urlPatterns = ['/checkout', ...]; // Add URL patterns
const textPatterns = ['enter card details', ...]; // Add text patterns
```

## ⚠️ Ethical Use Warning

**IMPORTANT**: These dorks are intended for:
- ✅ Security research (with permission)
- ✅ Penetration testing (authorized)
- ✅ Educational purposes
- ✅ Bug bounty programs
- ✅ Legitimate business research

**DO NOT USE FOR**:
- ❌ Unauthorized access
- ❌ Data theft
- ❌ Exploitation
- ❌ Illegal activities

Unauthorized access to computer systems is illegal in most jurisdictions.

## 💡 Tips for Best Results

1. **Start with Power Dorks** - They're the most targeted
2. **Use specific TLDs** - Better than searching all domains
3. **Combine multiple dorks** - Try variations
4. **Check recent results** - Use Google's time filters
5. **Respect robots.txt** - Don't scrape without permission
6. **Report vulnerabilities** - If you find issues, report them responsibly

## 🔍 Google Search Operators Used

- `site:` - Limit to specific domain/TLD
- `intext:` - Search within page text
- `intitle:` - Search within page title
- `inurl:` - Search within URL

## 📈 Performance

The generator creates:
- **624 power dorks** in ~1 second
- **23,360 total dorks** in ~2 seconds
- **HTML report** with interactive features
- **JSON export** for programmatic use

## 🛠️ Requirements

- Node.js 12+
- No external dependencies
- Works on Linux, macOS, Windows

## 📝 License

Use responsibly and ethically. For educational and authorized security research only.

## 🤝 Contributing

To add more patterns:
1. Edit the arrays in `dork-generator.js`
2. Run the generator
3. Test the new dorks
4. Share your improvements

## 📞 Support

For issues or questions about ethical use, consult with:
- Security professionals
- Legal advisors
- Bug bounty program guidelines
- Responsible disclosure policies

---

**Remember**: With great power comes great responsibility. Use these tools ethically and legally.
