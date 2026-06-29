"""
generate_docs.py
Zoho CRM — Leads Module Workflow Documentation
Style: API Reference (Postman/Swagger inspired), clean & professional
"""
from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

# ─────────────────────────────────────────────────────────────────
# PALETTE  (Postman/Swagger inspired)
# ─────────────────────────────────────────────────────────────────
WHITE      = (255, 255, 255)
PAGE_BG    = (252, 252, 253)
NAVY       = (18,  24,  40 )   # headings
BODY       = (44,  51,  69 )   # body text
MUTED      = (107, 114, 128)   # labels / captions
BORDER_CLR = (229, 231, 235)   # table borders

BLUE_DARK  = (37,  99,  235)   # primary blue
BLUE_MID   = (59,  130, 246)
BLUE_PALE  = (239, 246, 255)   # light blue bg

GREEN      = (16,  185, 129)   # GET / instant
GREEN_PALE = (236, 253, 245)

AMBER      = (217, 119, 6  )   # scheduled / warning
AMBER_PALE = (255, 251, 235)

RED        = (220, 38,  38 )   # DELETE
RED_PALE   = (254, 242, 242)

CODE_BG    = (24,  24,  37 )   # dark code bg
CODE_TEXT  = (167, 243, 208)   # green-ish monospace

TAG_POST   = (16,  185, 129)
TAG_PUT    = (234, 88,  12 )
TAG_GET    = (59,  130, 246)

def hx(rgb): return '{:02X}{:02X}{:02X}'.format(*rgb)

# ─────────────────────────────────────────────────────────────────
# XML UTILITIES
# ─────────────────────────────────────────────────────────────────
def cell_bg(cell, rgb):
    tc   = cell._tc
    tcPr = tc.get_or_add_tcPr()
    for old in tcPr.findall(qn('w:shd')): tcPr.remove(old)
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'),   'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'),  hx(rgb))
    tcPr.append(shd)

def cell_pad(cell, t=100, b=100, l=160, r=160):
    tc   = cell._tc
    tcPr = tc.get_or_add_tcPr()
    m    = OxmlElement('w:tcMar')
    for side, v in [('top',t),('bottom',b),('left',l),('right',r)]:
        e = OxmlElement(f'w:{side}')
        e.set(qn('w:w'), str(v)); e.set(qn('w:type'), 'dxa')
        m.append(e)
    tcPr.append(m)

def cell_border(cell, sides):
    """sides = dict of side -> (color_hex, sz='6', val='single')"""
    tc   = cell._tc
    tcPr = tc.get_or_add_tcPr()
    for old in tcPr.findall(qn('w:tcBorders')): tcPr.remove(old)
    bdr = OxmlElement('w:tcBorders')
    for name in ['top','left','bottom','right','insideH','insideV']:
        e = OxmlElement(f'w:{name}')
        if name in sides:
            clr, sz, val = sides[name]
            e.set(qn('w:val'),   val)
            e.set(qn('w:sz'),    sz)
            e.set(qn('w:color'), clr)
        else:
            e.set(qn('w:val'), 'none')
        bdr.append(e)
    tcPr.append(bdr)

def no_tbl_border(table):
    tbl  = table._tbl
    tblP = tbl.find(qn('w:tblPr'))
    if tblP is None:
        tblP = OxmlElement('w:tblPr'); tbl.insert(0, tblP)
    bdr = OxmlElement('w:tblBorders')
    for s in ['top','left','bottom','right','insideH','insideV']:
        e = OxmlElement(f'w:{s}'); e.set(qn('w:val'),'none'); bdr.append(e)
    tblP.append(bdr)

def set_col_widths(table, widths_cm):
    """widths_cm: list of floats in cm"""
    tbl = table._tbl
    tblGrid = OxmlElement('w:tblGrid')
    for w in widths_cm:
        gc = OxmlElement('w:gridCol')
        gc.set(qn('w:w'), str(int(w * 567)))  # 1 cm ≈ 567 twips
        tblGrid.append(gc)
    existing = tbl.find(qn('w:tblGrid'))
    if existing is not None: tbl.remove(existing)
    tbl.insert(1, tblGrid)

# ─────────────────────────────────────────────────────────────────
# PARAGRAPH / RUN HELPERS
# ─────────────────────────────────────────────────────────────────
def para(doc_or_cell, text='', bold=False, size=10.5, color=BODY,
         align=WD_ALIGN_PARAGRAPH.LEFT,
         sb=0, sa=4, font='Calibri', italic=False, mono=False):
    container = doc_or_cell if hasattr(doc_or_cell,'add_paragraph') else doc_or_cell
    p = container.add_paragraph()
    p.alignment = align
    p.paragraph_format.space_before = Pt(sb)
    p.paragraph_format.space_after  = Pt(sa)
    if text:
        r = p.add_run(text)
        r.bold       = bold
        r.italic     = italic
        r.font.name  = 'Consolas' if mono else font
        r.font.size  = Pt(size)
        r.font.color.rgb = RGBColor(*color)
    return p

def run(p, text, bold=False, size=10.5, color=BODY,
        font='Calibri', italic=False, mono=False):
    r = p.add_run(text)
    r.bold       = bold
    r.italic     = italic
    r.font.name  = 'Consolas' if mono else font
    r.font.size  = Pt(size)
    r.font.color.rgb = RGBColor(*color)
    return r

def h1(doc, text, sb=16, sa=2):
    para(doc, text, bold=True, size=22, color=NAVY,
         align=WD_ALIGN_PARAGRAPH.LEFT, sb=sb, sa=sa, font='Calibri')

def h2(doc, text, sb=14, sa=2):
    para(doc, text, bold=True, size=14, color=NAVY, sb=sb, sa=sa, font='Calibri')

def h3(doc, text, sb=10, sa=2):
    para(doc, text, bold=True, size=11, color=NAVY, sb=sb, sa=sa, font='Calibri')

def label(doc, text, sb=8, sa=3):
    """Small uppercase section label"""
    para(doc, text.upper(), bold=True, size=8, color=MUTED, sb=sb, sa=sa, font='Calibri')

def divider(doc):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(6)
    p.paragraph_format.space_after  = Pt(6)
    pPr = p._p.get_or_add_pPr()
    pBdr = OxmlElement('w:pBdr')
    bot  = OxmlElement('w:bottom')
    bot.set(qn('w:val'),   'single')
    bot.set(qn('w:sz'),    '4')
    bot.set(qn('w:space'), '1')
    bot.set(qn('w:color'), hx(BORDER_CLR))
    pBdr.append(bot)
    pPr.append(pBdr)

# ─────────────────────────────────────────────────────────────────
# TABLE COMPONENTS
# ─────────────────────────────────────────────────────────────────
def kv_table(doc, rows, col_widths=(5, 11)):
    """Clean key-value table, no borders, alternating rows."""
    t = doc.add_table(rows=len(rows), cols=2)
    no_tbl_border(t)
    set_col_widths(t, list(col_widths))
    for i, (k, v) in enumerate(rows):
        bg = (247, 248, 250) if i % 2 == 0 else WHITE
        kc = t.rows[i].cells[0]
        vc = t.rows[i].cells[1]
        cell_bg(kc, (238, 242, 248))
        cell_bg(vc, bg)
        cell_pad(kc, t=110, b=110, l=160, r=120)
        cell_pad(vc, t=110, b=110, l=160, r=160)
        border_b = {'bottom': (hx(BORDER_CLR), '4', 'single')}
        cell_border(kc, border_b)
        cell_border(vc, border_b)
        kp = kc.paragraphs[0]
        run(kp, k, bold=True, size=9.5, color=MUTED)
        vp = vc.paragraphs[0]
        run(vp, v, size=9.5, color=BODY)
    return t

def data_table(doc, headers, rows, accent=BLUE_DARK, col_widths=None):
    """Styled data table with colored header."""
    t = doc.add_table(rows=len(rows)+1, cols=len(headers))
    no_tbl_border(t)
    if col_widths:
        set_col_widths(t, col_widths)
    # Header
    for j, h in enumerate(headers):
        c = t.rows[0].cells[j]
        cell_bg(c, accent)
        cell_pad(c, t=110, b=110, l=160, r=160)
        p = c.paragraphs[0]
        run(p, h, bold=True, size=9, color=WHITE)
    # Rows
    for i, rd in enumerate(rows):
        bg = (247, 248, 250) if i % 2 == 0 else WHITE
        for j, val in enumerate(rd):
            c = t.rows[i+1].cells[j]
            cell_bg(c, bg)
            cell_pad(c, t=100, b=100, l=160, r=160)
            cell_border(c, {'bottom': (hx(BORDER_CLR), '4', 'single')})
            p = c.paragraphs[0]
            run(p, str(val), size=9, color=BODY)
    return t

def method_tag(doc, method):
    """Colored HTTP method pill."""
    colors = {'POST': TAG_POST, 'PUT': TAG_PUT, 'GET': TAG_GET}
    bg = colors.get(method.upper(), BLUE_MID)
    t = doc.add_table(rows=1, cols=2)
    no_tbl_border(t)
    mc = t.rows[0].cells[0]
    cell_bg(mc, bg)
    cell_pad(mc, t=70, b=70, l=140, r=140)
    mp = mc.paragraphs[0]
    mp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run(mp, method.upper(), bold=True, size=9, color=WHITE, mono=True)
    uc = t.rows[0].cells[1]
    cell_bg(uc, (240, 242, 246))
    cell_pad(uc, t=70, b=70, l=140, r=140)
    return t

def code_block(doc, text):
    """Dark-themed monospace code block."""
    t = doc.add_table(rows=1, cols=1)
    no_tbl_border(t)
    c = t.rows[0].cells[0]
    cell_bg(c, CODE_BG)
    cell_pad(c, t=180, b=180, l=220, r=220)
    p = c.paragraphs[0]
    r = p.add_run(text)
    r.font.name  = 'Consolas'
    r.font.size  = Pt(8.5)
    r.font.color.rgb = RGBColor(*CODE_TEXT)
    return t

def notice_box(doc, text, bg, text_color=BODY):
    t = doc.add_table(rows=1, cols=1)
    no_tbl_border(t)
    c = t.rows[0].cells[0]
    cell_bg(c, bg)
    cell_pad(c, t=120, b=120, l=180, r=180)
    p = c.paragraphs[0]
    run(p, text, size=9.5, color=text_color)
    return t

def condition_header(doc, number, title, accent=BLUE_DARK):
    t = doc.add_table(rows=1, cols=3)
    no_tbl_border(t)
    set_col_widths(t, [1.2, 0.1, 15])
    # Number badge
    nc = t.rows[0].cells[0]
    cell_bg(nc, accent)
    cell_pad(nc, t=130, b=130, l=160, r=160)
    np2 = nc.paragraphs[0]
    np2.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run(np2, f'#{number:02d}', bold=True, size=13, color=WHITE)
    # Spacer
    sc = t.rows[0].cells[1]
    cell_bg(sc, WHITE)
    # Title cell
    tc = t.rows[0].cells[2]
    cell_bg(tc, BLUE_PALE)
    cell_pad(tc, t=130, b=130, l=180, r=180)
    tp2 = tc.paragraphs[0]
    run(tp2, f'Condition {number}', bold=False, size=9, color=BLUE_MID)
    run(tp2, f'   {title}', bold=True, size=13, color=NAVY)
    return t

# ─────────────────────────────────────────────────────────────────
# BUILD DOCUMENT
# ─────────────────────────────────────────────────────────────────
doc = Document()
for sec in doc.sections:
    sec.top_margin    = Cm(2.0)
    sec.bottom_margin = Cm(2.0)
    sec.left_margin   = Cm(2.4)
    sec.right_margin  = Cm(2.4)

# ════════════════════════════════
# COVER PAGE
# ════════════════════════════════
# Top full-width banner
banner = doc.add_table(rows=1, cols=1)
no_tbl_border(banner)
bc = banner.rows[0].cells[0]
cell_bg(bc, NAVY)
cell_pad(bc, t=700, b=700, l=300, r=300)
bp1 = bc.paragraphs[0]
bp1.alignment = WD_ALIGN_PARAGRAPH.LEFT
run(bp1, 'Zoho CRM', bold=False, size=13, color=(99,179,237), mono=True)
bp2 = bc.add_paragraph()
run(bp2, 'Workflow Documentation', bold=True, size=28, color=WHITE)
bp3 = bc.add_paragraph()
bp3.paragraph_format.space_before = Pt(10)
run(bp3, 'Leads Module  —  Lead Assignment Workflow', size=11, color=(148,163,184))

doc.add_paragraph().paragraph_format.space_after = Pt(6)

# Meta strip
meta = doc.add_table(rows=1, cols=4)
no_tbl_border(meta)
set_col_widths(meta, [4, 4, 4, 4])
meta_items = [
    ('Organization', 'Codegnan IT Solutions'),
    ('Module',       'Leads'),
    ('Workflows',    '1  (Lead Assignment)'),
    ('Webhooks',     '1  (Chatrace Lead Updated)'),
]
for i, (k, v) in enumerate(meta_items):
    c = meta.rows[0].cells[i]
    cell_bg(c, (247, 248, 250))
    cell_pad(c, t=180, b=180, l=180, r=180)
    cell_border(c, {'top': (hx(BLUE_DARK), '8', 'single')})
    p = c.paragraphs[0]
    run(p, k + '\n', bold=True, size=8, color=MUTED)
    run(p, v, bold=True, size=10, color=NAVY)

doc.add_page_break()

# ════════════════════════════════
# TABLE OF CONTENTS
# ════════════════════════════════
h1(doc, 'Table of Contents', sb=0, sa=2)
divider(doc)
para(doc, '', sa=4)

toc_data = [
    (True,  '01', 'Workflow Overview'),
    (True,  '02', 'Lead Assignment  —  All Conditions'),
    (False, '',   'Condition 01  —  Social & Organic Leads'),
    (False, '',   'Condition 02  —  Suman TV Automation Lead'),
    (False, '',   'Condition 03  —  Google Map Leads'),
    (False, '',   'Condition 04  —  Hyderabad Local Hoardings'),
    (False, '',   'Condition 05  —  Paid Ads Leads'),
    (False, '',   'Condition 06  —  Direct Inbound (Front Desk)'),
    (False, '',   'Condition 07  —  2026 College Data'),
    (False, '',   'Condition 08  —  Web & Web CTA Leads'),
    (True,  '03', 'Webhook Reference'),
    (False, '',   'Chatrace Lead Updated  —  Full Specification'),
]
for is_main, num, title in toc_data:
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(1)
    p.paragraph_format.space_after  = Pt(2 if is_main else 1)
    if is_main:
        run(p, f'{num}  ', bold=True, size=10.5, color=BLUE_DARK, mono=True)
        run(p, title, bold=True, size=10.5, color=NAVY)
    else:
        run(p, '        ↳  ', size=9, color=MUTED)
        run(p, title, size=9, color=BODY)

doc.add_page_break()

# ════════════════════════════════
# SECTION 01 — OVERVIEW
# ════════════════════════════════
h1(doc, '01  Workflow Overview', sb=0)
divider(doc)
para(doc, 'High-level summary of the Lead Assignment workflow in Zoho CRM.',
     size=10, color=MUTED, sb=4, sa=10)

kv_table(doc, [
    ('Workflow Name', 'Lead Assignment'),
    ('Module',        'Leads'),
    ('Trigger',       'Executed when a Lead is CREATED'),
    ('Total Conditions', '8'),
    ('Status',        'Active'),
    ('Description',
     'Automatically assigns the correct lead owner based on the lead source. '
     'Each condition checks specific fields (Lead Origin, Skype ID, Tag) and '
     'routes the lead to the right user or group immediately or after a delay. '
     'Condition 01 also fires a POST webhook to Chatrace 2 minutes after creation.'),
], col_widths=(5.5, 11))

doc.add_page_break()

# ════════════════════════════════
# SECTION 02 — CONDITIONS
# ════════════════════════════════
h1(doc, '02  Lead Assignment  —  Conditions', sb=0)
divider(doc)
para(doc, 'All 8 conditions are evaluated top-down when a new lead is created. '
     'The first matching condition executes its actions.',
     size=10, color=MUTED, sb=4, sa=12)

# ─── CONDITION DATA ───────────────────────────────────────────────
conditions = [
    {
        'n': 1, 'title': 'Social & Organic Leads',
        'criteria': [
            ('1', 'Lead Origin', 'IS',
             'Instagram, Instagram Bio, Just Dail, Parent\'s Meet,\nSuman TV CTA, Webinar Attendees, WhatsApp'),
        ],
        'pattern': None,
        'instant':   [{'type': 'owner', 'to': 'Yaram Darahas & 2 more'}],
        'scheduled': [{'timing': '2 Minutes after Rule Trigger Time',
                       'type': 'webhook', 'ref': 'Chatrace Lead Updated'}],
    },
    {
        'n': 2, 'title': 'Suman TV Automation Lead',
        'criteria': [
            ('1', 'Skype ID',    'IS',       'Suman TV Automation Lead'),
            ('2', 'Total Calls', 'IS EMPTY', '—'),
        ],
        'pattern': '( 1 AND 2 )',
        'instant':   [],
        'scheduled': [{'timing': '20 Minutes after Rule Trigger Time',
                       'type': 'owner', 'to': 'Deva Anil Pedda & 2 more',
                       'note': 'Delayed to ensure lead is uncontacted before assignment.'}],
    },
    {
        'n': 3, 'title': 'Google Map Leads',
        'criteria': [
            ('1', 'Skype ID',    'CONTAINS', 'Google Map'),
            ('2', 'Total Calls', 'IS EMPTY', '—'),
        ],
        'pattern': '( 1 AND 2 )',
        'instant':   [],
        'scheduled': [{'timing': '20 Minutes after Rule Trigger Time',
                       'type': 'owner', 'to': 'Deva Anil Pedda & 2 more',
                       'note': 'Delayed to ensure lead is uncontacted before assignment.'}],
    },
    {
        'n': 4, 'title': 'Hyderabad Local Hoardings',
        'criteria': [
            ('1', 'Skype ID',    'IS',       'Hyderabad Local Hoardings'),
            ('2', 'Total Calls', 'IS EMPTY', '—'),
        ],
        'pattern': '( 1 AND 2 )',
        'instant':   [],
        'scheduled': [{'timing': '20 Minutes after Rule Trigger Time',
                       'type': 'owner', 'to': 'Deva Anil Pedda & 2 more',
                       'note': 'Delayed to ensure lead is uncontacted before assignment.'}],
    },
    {
        'n': 5, 'title': 'Paid Ads Leads',
        'criteria': [
            ('1', 'Lead Origin', 'IS', 'Google Ads,  Google AdWords,  Meta Ads'),
        ],
        'pattern': None,
        'instant':   [{'type': 'owner', 'to': 'Maha Lakshmi Pusapati & more'}],
        'scheduled': [],
    },
    {
        'n': 6, 'title': 'Direct Inbound (Front Desk)',
        'criteria': [
            ('1', 'Lead Origin',    'IS', 'Direct Inbound'),
            ('2', 'Social Lead ID', 'IS', 'Front Dest Lead Creation'),
        ],
        'pattern': '( 1 AND 2 )',
        'instant':   [{'type': 'owner', 'to': 'Yaram Darahas & 2 more'}],
        'scheduled': [],
    },
    {
        'n': 7, 'title': '2026 College Data',
        'criteria': [
            ('1', 'Lead Origin', 'IS', '2026 College Data'),
            ('2', 'Tag',         'IS', 'IVR Blast Interested'),
        ],
        'pattern': '( 1 AND 2 )',
        'instant':   [{'type': 'owner', 'to': 'To group: Counsellors'}],
        'scheduled': [],
    },
    {
        'n': 8, 'title': 'Web & Web CTA Leads',
        'criteria': [
            ('1', 'Lead Origin', 'IS', 'Web,  Web CTA'),
        ],
        'pattern': None,
        'instant':   [{'type': 'owner', 'to': 'Indu Gorajana'}],
        'scheduled': [],
    },
]

for cond in conditions:
    # ── Header
    condition_header(doc, cond['n'], cond['title'])
    para(doc, '', sb=0, sa=4)

    # ── Criteria
    label(doc, 'Criteria')
    data_table(doc,
               ['#', 'Field', 'Operator', 'Value'],
               cond['criteria'],
               accent=NAVY,
               col_widths=[0.6, 3.5, 2.5, 9.5])

    if cond['pattern']:
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(4)
        p.paragraph_format.space_after  = Pt(2)
        run(p, 'Pattern  ', bold=True, size=8.5, color=MUTED)
        run(p, cond['pattern'], bold=True, size=9, color=BLUE_DARK, mono=True)

    # ── Instant Actions
    label(doc, 'Instant Actions', sb=10)
    if cond['instant']:
        for a in cond['instant']:
            kv_table(doc, [
                ('Action Type', 'Assign Owner'),
                ('Assigned To', a['to']),
            ], col_widths=(4, 12))
    else:
        para(doc, 'No instant actions defined.', italic=True,
             size=9, color=MUTED, sb=0, sa=2)

    # ── Scheduled Actions
    label(doc, 'Scheduled Actions', sb=10)
    if cond['scheduled']:
        for sa in cond['scheduled']:
            notice_box(doc,
                       f'⏱  Executes  {sa["timing"]}',
                       AMBER_PALE, AMBER)
            para(doc, '', sa=3)
            if sa['type'] == 'owner':
                kv_table(doc, [
                    ('Action Type', 'Assign Owner'),
                    ('Assigned To', sa['to']),
                    ('Note',        sa.get('note', '—')),
                ], col_widths=(4, 12))
            elif sa['type'] == 'webhook':
                kv_table(doc, [
                    ('Action Type', 'Webhook'),
                    ('Webhook Ref', sa['ref']),
                    ('Full spec',   'See Section 03 — Webhook Reference'),
                ], col_widths=(4, 12))
    else:
        para(doc, 'No scheduled actions defined.', italic=True,
             size=9, color=MUTED, sb=0, sa=2)

    divider(doc)

doc.add_page_break()

# ════════════════════════════════
# SECTION 03 — WEBHOOK REFERENCE
# ════════════════════════════════
h1(doc, '03  Webhook Reference', sb=0)
divider(doc)
para(doc,
     'Complete technical specification for every webhook used across the '
     'Lead Assignment workflow.',
     size=10, color=MUTED, sb=4, sa=12)

# ── Webhook header card
wh_card = doc.add_table(rows=1, cols=1)
no_tbl_border(wh_card)
wc = wh_card.rows[0].cells[0]
cell_bg(wc, NAVY)
cell_pad(wc, t=300, b=300, l=280, r=280)
cell_border(wc, {'left': (hx(GREEN), '16', 'single')})
wp1 = wc.paragraphs[0]
run(wp1, 'POST  ', bold=True, size=10, color=GREEN, mono=True)
run(wp1, 'https://api.chatrace.com/users', size=10,
    color=(148,163,184), mono=True)
wp2 = wc.add_paragraph()
wp2.paragraph_format.space_before = Pt(6)
run(wp2, 'Chatrace Lead Updated', bold=True, size=16, color=WHITE)
wp3 = wc.add_paragraph()
wp3.paragraph_format.space_before = Pt(4)
run(wp3, 'Syncs new lead data from Zoho CRM into Chatrace.',
    size=9.5, color=(148,163,184))

para(doc, '', sa=8)

# General info
label(doc, 'Endpoint Details', sb=0)
kv_table(doc, [
    ('Webhook Name',    'Chatrace Lead Updated'),
    ('Used In',         'Lead Assignment  —  Condition 01  (Scheduled Action)'),
    ('Method',          'POST'),
    ('URL',             'https://api.chatrace.com/users'),
    ('Authorization',   'General'),
    ('Body Format',     'Raw / JSON'),
    ('Date Format',     'yyyy-mm-dd'),
    ('Execution Delay', '2 minutes after Lead is CREATED'),
    ('Purpose',
     'Tags the Chatrace subscriber as "Zoho_Updated" and pushes all key '
     'lead fields: phone, name, email, owner, location, course, lead status, '
     'passout year, source, ad attribution data, and Zoho Lead ID.'),
], col_widths=(5, 11))

# Headers
label(doc, 'Request Headers', sb=14)
data_table(doc,
           ['Parameter Name', 'Value'],
           [
               ('X-ACCESS-TOKEN', '1853853.I5E5YR7qRbx2iDJu6xO1sEx8lRN3mzsU7ryZ'),
               ('Content-Type',   'application/json'),
               ('accept',         'application/json'),
           ],
           accent=NAVY,
           col_widths=[6, 10])

# Body
label(doc, 'Request Body  —  Raw JSON', sb=14)
code_block(doc, '''{
  "phone":      "${Leads.Phone}",
  "first_name": "${Leads.Lead Name}",

  "actions": [

    { "action": "add_tag",
      "tag_name": "Zoho_Updated" },

    { "action": "set_field_value", "field_name": "email",
      "value": "${Leads.Email}" },

    { "action": "set_field_value", "field_name": "Zoho_LeadOwner",
      "value": "${Leads.Lead Owner}" },

    { "action": "set_field_value", "field_name": "Zoho_Location",
      "value": "${Leads.Batch Location}" },

    { "action": "set_field_value", "field_name": "Parent_phone",
      "value": "${Leads.Mobile}" },

    { "action": "set_field_value", "field_name": "Zoho_Course",
      "value": "${Leads.Course Name}" },

    { "action": "set_field_value", "field_name": "Zoho_Status",
      "value": "${Leads.Lead Status}" },

    { "action": "set_field_value", "field_name": "Zoho_PassoutYr",
      "value": "${Leads.Passed Out Year}" },

    { "action": "set_field_value", "field_name": "Zoho_Source",
      "value": "${Leads.Lead Source}" },

    { "action": "set_field_value", "field_name": "Meta Ad Agency",
      "value": "${Leads.Meta Ad Agency}" },

    { "action": "set_field_value", "field_name": "Google Ads Agency",
      "value": "${Leads.Google Ads Agency}" },

    { "action": "set_field_value", "field_name": "First_Touch_Point",
      "value": "${Leads.First Touch Point}" },

    { "action": "set_field_value", "field_name": "Meta_Ad_Date",
      "value": "${Leads.Meta Ads Date}" },

    { "action": "set_field_value", "field_name": "Google_Ad_Date",
      "value": "${Leads.Google Ads Date}" },

    { "action": "set_field_value", "field_name": "Zoho_Lead_ID",
      "value": "${Leads.Lead Id}" }

  ]
}''')

# Field mapping
label(doc, 'Field Mapping Reference', sb=14)
data_table(doc,
           ['JSON Field / Action', 'Zoho CRM Source Field', 'Description'],
           [
               ('phone',                   '${Leads.Phone}',             'Student primary phone number'),
               ('first_name',              '${Leads.Lead Name}',         'Full name of the lead'),
               ('add_tag → Zoho_Updated',  '—',                          'Tags subscriber in Chatrace as synced from Zoho'),
               ('email',                   '${Leads.Email}',             'Lead email address'),
               ('Zoho_LeadOwner',          '${Leads.Lead Owner}',        'CRM-assigned owner name'),
               ('Zoho_Location',           '${Leads.Batch Location}',    'Student batch / city location'),
               ('Parent_phone',            '${Leads.Mobile}',            'Parent or alternate contact number'),
               ('Zoho_Course',             '${Leads.Course Name}',       'Course the lead is interested in'),
               ('Zoho_Status',             '${Leads.Lead Status}',       'Current lead status in CRM'),
               ('Zoho_PassoutYr',          '${Leads.Passed Out Year}',   'Graduation / passout year'),
               ('Zoho_Source',             '${Leads.Lead Source}',       'Lead source channel'),
               ('Meta Ad Agency',          '${Leads.Meta Ad Agency}',    'Meta ads agency name'),
               ('Google Ads Agency',       '${Leads.Google Ads Agency}', 'Google ads agency name'),
               ('First_Touch_Point',       '${Leads.First Touch Point}', 'First recorded marketing touch point'),
               ('Meta_Ad_Date',            '${Leads.Meta Ads Date}',     'Date of Meta ad interaction'),
               ('Google_Ad_Date',          '${Leads.Google Ads Date}',   'Date of Google ad interaction'),
               ('Zoho_Lead_ID',            '${Leads.Lead Id}',           'Unique Zoho CRM Lead record ID'),
           ],
           accent=NAVY,
           col_widths=[5.5, 5, 5.5])

# ─── SAVE ─────────────────────────────────────────────────────────
out = '/Users/jansaidashaik/zoho-documentation/Zoho_CRM_Leads_Module_Workflows.docx'
doc.save(out)
print(f'✅  Saved → {out}')
