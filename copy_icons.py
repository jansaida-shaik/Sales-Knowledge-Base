import shutil
import os

src_dir = "/Users/jansaidashaik/Sales Knowledge Base/ Zoho Branding Kit/Product Icons - SVG/"
dest_dir = "/Users/jansaidashaik/Sales Knowledge Base/assets/logos/"

# Copy books.svg and mail.svg
try:
    shutil.copy(os.path.join(src_dir, "books.svg"), os.path.join(dest_dir, "zoho-books.svg"))
    print("✓ zoho-books.svg copied")
except Exception as e:
    print(f"✗ Error copying books.svg: {e}")

try:
    shutil.copy(os.path.join(src_dir, "mail.svg"), os.path.join(dest_dir, "zoho-mail.svg"))
    print("✓ zoho-mail.svg copied")
except Exception as e:
    print(f"✗ Error copying mail.svg: {e}")

# List contents to verify
print("\nContents of assets/logos:")
for f in sorted(os.listdir(dest_dir)):
    print(f"  - {f}")
