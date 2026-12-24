# Makes the Class Quiz template and puts it in src/games/shows/template-data.js.   python3 tests/template.py
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
from openpyxl.worksheet.datavalidation import DataValidation
wb=Workbook();w=wb.active;w.title='Questions'
H=['Category','Points','Question','Answer','Also accept','Wrong 1','Wrong 2','Wrong 3']
R=[['Plants',200,'The part of a plant that takes in water from the soil','Roots','the roots','Leaves','Stem','Petals'],
['Plants',400,'The green stuff in leaves that captures sunlight','Chlorophyll','','Chlorine','Carbon','Cellulose'],
['Plants',600,'The gas plants take in from the air to make food','Carbon dioxide','CO2','Oxygen','Nitrogen','Helium'],
['Plants',800,'How plants turn sunlight into food','Photosynthesis','','Respiration','Pollination','Digestion'],
['Plants',1000,'The tiny openings on a leaf that let gases in and out','Stomata','stoma','Pores','Veins','Spores'],
['Fractions',200,'1/2 + 1/4 = ?','3/4','0.75','2/6','1/6','1/8'],
['Fractions',400,'1/3 of 12','4','four','3','6','9'],
['Fractions',600,'The top number of a fraction','Numerator','','Denominator','Quotient','Factor'],
['Fractions',800,'6/8 in simplest form','3/4','','2/3','1/2','3/8'],
['Fractions',1000,'1/2 divided by 1/4','2','two','1/8','1/2','4'],
['Final','','The scientist famous for tracking traits in pea plants','Gregor Mendel','Mendel','Charles Darwin','Marie Curie','Isaac Newton']]
A=lambda **k:Font(name='Arial',size=11,**k);thin=Side(style='thin',color='D9D9D9')
for j,h in enumerate(H,1):
    c=w.cell(1,j,h);c.font=A(bold=True,color='FFFFFF');c.fill=PatternFill('solid',fgColor='4A2350' if j<5 and j!=2 else '8A6A92');c.alignment=Alignment(vertical='center')
for i,r in enumerate(R,2):
    for j,v in enumerate(r,1):
        c=w.cell(i,j,v if v!='' else None);c.font=A();c.alignment=Alignment(wrap_text=j==3,vertical='top')
        if j!=2 and isinstance(v,str):c.number_format='@'
for i in range(2,302):
    for j in range(1,9):
        c=w.cell(i,j);c.border=Border(bottom=thin);c.font=A()
        if j>=4:c.number_format='@'
for l,x in zip('ABCDEFGH',[18,9,58,24,20,18,18,18]):w.column_dimensions[l].width=x
w.row_dimensions[1].height=24;w.freeze_panes='A2'
dv=DataValidation(type='decimal',operator='greaterThanOrEqual',formula1='0',allow_blank=True,showErrorMessage=True,error='Points should be a number, or blank');w.add_data_validation(dv);dv.add('B2:B301')
h=wb.create_sheet('How it works');h.column_dimensions['A'].width=18;h.column_dimensions['B'].width=88
L=[('Type over the examples on the Questions sheet, then save the file and load it into Class Quiz.',''),('',''),('Column','What goes in it'),('Category','The heading on the board. Five questions fills a column; with more, each game picks a different five.'),('Points','Optional. The higher the number, the lower on the board. Leave it blank and the order is random.'),('Question','What everyone sees.'),('Answer','The right answer. Small typing slips are forgiven, but numbers have to match.'),('Also accept','Optional. Other right answers, with semicolons between them.'),('Wrong 1, 2, 3','Optional. Used when you play with four choices. Leave them blank and it borrows other answers from your sheet.'),('',''),('Final','Put Final in the Category column for a last question everyone bets on.'),('More sheets','You can keep a unit on each sheet of the workbook. If there’s no Category column, the sheet’s name is used.')]
for i,(a,b) in enumerate(L,1):
    for j,v in ((1,a),(2,b)):
        c=h.cell(i,j,v or None);c.font=A(bold=j==1 or i==3);c.alignment=Alignment(wrap_text=j==2,vertical='top')
wb.save('/tmp/Class Quiz template.xlsx')
import base64;b=base64.b64encode(open('/tmp/Class Quiz template.xlsx','rb').read()).decode();print(len(b))
open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'../src/games/shows/template-data.js'),'w').write("/* the spreadsheet teachers start from (Class Quiz template.xlsx), as text so it works without the internet. Made by tests/template.py */\nconst KA_XLSX='"+b+"';\n")
