#!/usr/bin/env python3
"""
Advanced Google Dork Generator for Ebook Payment Pages
Generates powerful search queries across all major TLDs
"""

# Major TLDs to target
TLDS = [
    'com', 'ca', 'nl', 'uk', 'fr', 'de', 'au', 'in', 'br', 'es', 
    'it', 'ru', 'jp', 'cn', 'mx', 'se', 'no', 'dk', 'fi', 'pl',
    'be', 'ch', 'at', 'ie', 'nz', 'sg', 'hk', 'za', 'kr', 'tw',
    'org', 'net', 'edu', 'gov', 'co', 'io', 'ai', 'app', 'dev'
]

# Payment-related URL patterns
PAYMENT_URLS = [
    '/checkout',
    '/cart',
    '/donate',
    '/donate-now.html',
    '/payment',
    '/subscribe',
    '/membership',
    '/billing',
    '/order',
    '/purchase',
    '/buy',
    '/shop/checkout',
    '/store/cart',
    '/pay',
    '/secure-checkout',
    '/proceed-to-payment',
    '/payment-gateway',
    '/complete-order'
]

# Payment system indicators
PAYMENT_SYSTEMS = [
    'powered by woocommerce',
    'woocommerce',
    'wp-content',
    'adyen checkout',
    'stripe checkout',
    'paypal checkout',
    'square checkout',
    'shopify checkout',
    'enter card details',
    'secure payment',
    'billing information',
    'payment information',
    'credit card',
    'proceed to payment',
    'complete payment',
    'secure checkout',
    'ssl secure'
]

# Ebook-related terms
EBOOK_TERMS = [
    'ebook',
    'e-book',
    'digital book',
    'PDF',
    'epub',
    'mobi',
    'kindle book',
    'audiobook',
    'digital download'
]

# Action phrases
ACTION_PHRASES = [
    'buy now',
    'add to cart',
    'purchase now',
    'buy membership',
    'paid plan',
    'instant download',
    'download now',
    'get access',
    'unlock content',
    'premium access'
]

def generate_basic_dorks():
    """Generate basic ebook + payment action dorks for all TLDs"""
    dorks = []
    
    for tld in TLDS:
        for ebook_term in EBOOK_TERMS:
            for action in ACTION_PHRASES:
                # Pattern 1: intext + intitle
                dork = f'site:.{tld} intext:"{ebook_term}" intitle:"{action}"'
                dorks.append(dork)
    
    return dorks

def generate_url_pattern_dorks():
    """Generate dorks targeting specific URL patterns"""
    dorks = []
    
    for tld in TLDS:
        for url_pattern in PAYMENT_URLS:
            for ebook_term in EBOOK_TERMS:
                # Pattern 2: URL + ebook term
                dork = f'site:.{tld} inurl:"{url_pattern}" intext:"{ebook_term}"'
                dorks.append(dork)
    
    return dorks

def generate_payment_system_dorks():
    """Generate dorks targeting specific payment systems"""
    dorks = []
    
    for tld in TLDS:
        for payment_sys in PAYMENT_SYSTEMS:
            for ebook_term in EBOOK_TERMS:
                # Pattern 3: Payment system + ebook
                dork = f'site:.{tld} intext:"{payment_sys}" intext:"{ebook_term}"'
                dorks.append(dork)
    
    return dorks

def generate_combined_powerful_dorks():
    """Generate powerful combined dorks with multiple criteria"""
    dorks = []
    
    for tld in TLDS:
        # WooCommerce specific
        dorks.append(f'site:.{tld} intext:"ebook" intext:"powered by woocommerce" inurl:"/checkout"')
        dorks.append(f'site:.{tld} intext:"digital book" intext:"woocommerce" inurl:"/cart"')
        dorks.append(f'site:.{tld} intext:"PDF" intext:"wp-content" inurl:"/product"')
        
        # Payment gateway specific
        dorks.append(f'site:.{tld} intext:"ebook" intext:"enter card details" intitle:"checkout"')
        dorks.append(f'site:.{tld} intext:"ebook" intext:"billing information" inurl:"/payment"')
        dorks.append(f'site:.{tld} intext:"ebook" intext:"adyen checkout"')
        dorks.append(f'site:.{tld} intext:"ebook" intext:"secure payment" inurl:"/buy"')
        dorks.append(f'site:.{tld} intext:"ebook" intext:"proceed to payment"')
        
        # Donation pages
        dorks.append(f'site:.{tld} inurl:"donate-now.html" intext:"ebook"')
        dorks.append(f'site:.{tld} inurl:"/donate" intext:"digital book" intitle:"support"')
        
        # Membership/Subscription
        dorks.append(f'site:.{tld} intext:"ebook" intitle:"membership" inurl:"/subscribe"')
        dorks.append(f'site:.{tld} intext:"ebook" intitle:"premium" intext:"billing information"')
        
        # Instant download with payment
        dorks.append(f'site:.{tld} intext:"ebook" "instant download" intitle:"buy" inurl:"/checkout"')
        dorks.append(f'site:.{tld} intext:"PDF" "secure checkout" inurl:"/cart"')
        
        # Multiple payment indicators
        dorks.append(f'site:.{tld} intext:"ebook" ("add to cart" | "buy now" | "checkout")')
        dorks.append(f'site:.{tld} inurl:"/checkout" intext:"ebook" ("credit card" | "payment")')
    
    return dorks

def generate_advanced_dorks():
    """Generate advanced multi-criteria dorks"""
    dorks = []
    
    for tld in TLDS:
        # File type specific
        dorks.append(f'site:.{tld} filetype:pdf intext:"buy now" inurl:"/shop"')
        dorks.append(f'site:.{tld} filetype:epub intext:"purchase" inurl:"/store"')
        
        # Price indicators
        dorks.append(f'site:.{tld} intext:"ebook" intext:"$" intitle:"buy" inurl:"/product"')
        dorks.append(f'site:.{tld} intext:"ebook" intext:"price" inurl:"/checkout"')
        
        # Shopping cart systems
        dorks.append(f'site:.{tld} intext:"ebook" inurl:"/cart" intext:"quantity"')
        dorks.append(f'site:.{tld} intext:"ebook" inurl:"/basket" intitle:"checkout"')
        
        # Secure payment indicators
        dorks.append(f'site:.{tld} intext:"ebook" intext:"ssl secure" inurl:"/payment"')
        dorks.append(f'site:.{tld} intext:"ebook" intext:"encrypted" intitle:"checkout"')
        
        # Platform specific
        dorks.append(f'site:.{tld} intext:"ebook" inurl:"wp-content/plugins/woocommerce"')
        dorks.append(f'site:.{tld} intext:"ebook" inurl:"/shop" intext:"powered by shopify"')
        
        # Order completion pages
        dorks.append(f'site:.{tld} intext:"ebook" inurl:"/complete-order"')
        dorks.append(f'site:.{tld} intext:"ebook" inurl:"/order-received"')
        dorks.append(f'site:.{tld} intext:"ebook" intitle:"order confirmation"')
    
    return dorks

def generate_ultra_specific_dorks():
    """Generate ultra-specific targeted dorks"""
    dorks = []
    
    for tld in TLDS:
        # WooCommerce + specific pages
        dorks.append(f'site:.{tld} inurl:"/product/" intext:"ebook" intext:"woocommerce" intext:"add to cart"')
        dorks.append(f'site:.{tld} inurl:"/shop/" intext:"digital download" intext:"wp-content"')
        
        # Payment gateway combinations
        dorks.append(f'site:.{tld} intext:"ebook" ("stripe" | "paypal" | "adyen") inurl:"/checkout"')
        dorks.append(f'site:.{tld} intext:"PDF" ("credit card" | "debit card") inurl:"/payment"')
        
        # Membership sites
        dorks.append(f'site:.{tld} intext:"ebook" inurl:"/membership" intext:"recurring payment"')
        dorks.append(f'site:.{tld} intext:"ebook" inurl:"/subscribe" intext:"monthly" intext:"billing"')
        
        # Download + payment
        dorks.append(f'site:.{tld} intext:"ebook" "instant access" "secure payment" inurl:"/buy"')
        dorks.append(f'site:.{tld} intext:"digital book" "immediate download" inurl:"/checkout"')
        
        # Form fields
        dorks.append(f'site:.{tld} intext:"ebook" intext:"card number" inurl:"/payment"')
        dorks.append(f'site:.{tld} intext:"ebook" intext:"cvv" inurl:"/checkout"')
        dorks.append(f'site:.{tld} intext:"ebook" intext:"expiry date" intitle:"payment"')
    
    return dorks

def save_dorks_to_file(dorks, filename):
    """Save dorks to a text file"""
    with open(filename, 'w', encoding='utf-8') as f:
        for i, dork in enumerate(dorks, 1):
            f.write(f"{i}. {dork}\n")
    print(f"✓ Saved {len(dorks)} dorks to {filename}")

def main():
    print("=" * 80)
    print("ADVANCED EBOOK PAYMENT PAGE DORK GENERATOR")
    print("=" * 80)
    print()
    
    all_dorks = []
    
    print("Generating basic dorks...")
    basic = generate_basic_dorks()
    all_dorks.extend(basic)
    print(f"✓ Generated {len(basic)} basic dorks")
    
    print("Generating URL pattern dorks...")
    url_dorks = generate_url_pattern_dorks()
    all_dorks.extend(url_dorks)
    print(f"✓ Generated {len(url_dorks)} URL pattern dorks")
    
    print("Generating payment system dorks...")
    payment_dorks = generate_payment_system_dorks()
    all_dorks.extend(payment_dorks)
    print(f"✓ Generated {len(payment_dorks)} payment system dorks")
    
    print("Generating combined powerful dorks...")
    combined = generate_combined_powerful_dorks()
    all_dorks.extend(combined)
    print(f"✓ Generated {len(combined)} combined dorks")
    
    print("Generating advanced dorks...")
    advanced = generate_advanced_dorks()
    all_dorks.extend(advanced)
    print(f"✓ Generated {len(advanced)} advanced dorks")
    
    print("Generating ultra-specific dorks...")
    ultra = generate_ultra_specific_dorks()
    all_dorks.extend(ultra)
    print(f"✓ Generated {len(ultra)} ultra-specific dorks")
    
    print()
    print("=" * 80)
    print(f"TOTAL DORKS GENERATED: {len(all_dorks)}")
    print("=" * 80)
    print()
    
    # Save to files
    save_dorks_to_file(all_dorks, 'all_ebook_dorks.txt')
    save_dorks_to_file(combined, 'powerful_combined_dorks.txt')
    save_dorks_to_file(ultra, 'ultra_specific_dorks.txt')
    
    print()
    print("Sample of most powerful dorks:")
    print("-" * 80)
    for i, dork in enumerate(combined[:20], 1):
        print(f"{i}. {dork}")
    
    print()
    print("Files created:")
    print("  • all_ebook_dorks.txt - All generated dorks")
    print("  • powerful_combined_dorks.txt - Most powerful combined dorks")
    print("  • ultra_specific_dorks.txt - Ultra-specific targeted dorks")

if __name__ == "__main__":
    main()
