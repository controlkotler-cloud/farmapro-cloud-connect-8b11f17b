# -*- coding: utf-8 -*-
# Plantilla exclusiva de la Rebotica, 1.er trimestre de 2027: «El libro de faltas».
# Registro de lo que piden en el mostrador y no hay, con la venta que se escapa
# por categoría, por motivo y por mes. Solo sale de los cajones (no está en Recursos).
# Sin macros; compatible con Excel, Numbers y Google Sheets. Paleta de DESIGN.md.
#
# Uso: uv run --with openpyxl python _generar-libro-faltas.py <salida.xlsx>

import sys

from openpyxl import Workbook
from openpyxl.comments import Comment
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

LIME = "88C835"
LIME_SOFT = "F4F8EA"
INK = "1A1A1A"
MUTED = "6B7280"
LINE = "E5E7EB"
INPUT = "FFF8DC"   # celdas que rellena la farmacia
AVISO = "FDF0C8"
BLUE = "0000FF"

FONT = "Calibri"
thin = Side(style="thin", color=LINE)
box = Border(left=thin, right=thin, top=thin, bottom=thin)

FILAS = 500                     # filas de registro
R0 = 6                          # primera fila de datos en «Registro»
R1 = R0 + FILAS - 1

CATEGORIAS = [
    "Medicamento con receta",
    "Medicamento sin receta",
    "Dermocosmética",
    "Nutrición y complementos",
    "Infantil",
    "Ortopedia",
    "Higiene y cuidado",
    "Veterinaria",
    "Otro",
]
MOTIVOS = [
    "Desabastecimiento",
    "Rotura de stock nuestra",
    "No lo trabajamos",
    "Pedido no llegado",
    "Otro",
]
ACCIONES = [
    "Encargo",
    "Alternativa vendida",
    "Se fue sin nada",
    "Derivado a otra farmacia",
]
VOLVIO = ["Sí", "No", "Pendiente"]
DECISIONES = [
    "Incorporar al surtido",
    "Subir stock mínimo",
    "Buscar otro proveedor",
    "Avisar al cliente cuando llegue",
    "No hacer nada",
]
MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio",
         "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"]

COLS = [
    ("Fecha", 12),
    ("Qué pidió (producto o necesidad)", 34),
    ("Categoría", 24),
    ("Motivo de la falta", 24),
    ("Qué hicimos", 24),
    ("¿Volvió a por él?", 14),
    ("Importe aprox. (€)", 14),
    ("Quién lo apuntó", 16),
    ("Veces pedido", 10),
]


def lista(valores):
    return '"' + ",".join(valores) + '"'


def titulo(ws, texto, sub, ancho):
    ws["A1"] = texto
    ws["A1"].font = Font(name=FONT, size=16, bold=True, color=INK)
    ws["A2"] = sub
    ws["A2"].font = Font(name=FONT, size=10, color=MUTED)
    ws["A2"].alignment = Alignment(wrap_text=True, vertical="top")
    ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=ancho)
    ws.merge_cells(start_row=2, start_column=1, end_row=2, end_column=ancho)
    ws.row_dimensions[1].height = 26
    ws.row_dimensions[2].height = 30


def cabecera(ws, fila, valores, col0=1):
    for i, v in enumerate(valores):
        c = ws.cell(row=fila, column=col0 + i, value=v)
        c.font = Font(name=FONT, size=10, bold=True, color=INK)
        c.fill = PatternFill("solid", fgColor=LIME_SOFT)
        c.border = box
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    ws.row_dimensions[fila].height = 32


def celda(ws, ref, valor, *, bold=False, color=INK, fmt=None, fill=None, align=None, size=10):
    c = ws[ref]
    c.value = valor
    c.font = Font(name=FONT, size=size, bold=bold, color=color)
    c.border = box
    if fmt:
        c.number_format = fmt
    if fill:
        c.fill = PatternFill("solid", fgColor=fill)
    if align:
        c.alignment = Alignment(horizontal=align, vertical="center")
    return c


def rango(col):
    return f"Registro!${col}${R0}:${col}${R1}"


wb = Workbook()

# --------------------------------------------------------------- CÓMO SE USA
ws = wb.active
ws.title = "Cómo se usa"
ws.sheet_view.showGridLines = False
titulo(ws, "El libro de faltas",
       "Plantilla exclusiva de la Rebotica · farmapro. Lo que te piden y no tienes, "
       "apuntado en diez segundos, para ver cada mes qué venta se escapa y por qué.", 9)

pasos = [
    ("1", "Ponlo a mano en el mostrador (en el ordenador o impreso). Cada vez que alguien pide algo que no hay, "
          "se apunta una línea en «Registro». Solo las celdas amarillas."),
    ("2", "Rellena la categoría, el motivo y qué hicisteis eligiendo de la lista desplegable. "
          "El importe es aproximado: el PVP de lo que pidió."),
    ("3", "Cuando el cliente vuelva a recoger un encargo, cambia «¿Volvió a por él?» a «Sí». "
          "Si pasa una semana sin venir, ponlo en «No»."),
    ("4", "El viernes, cinco minutos con «Resumen»: qué categoría pierde más, qué motivo se repite "
          "y qué productos se piden tres veces o más (salen marcados en «Registro»)."),
    ("5", "Una vez al mes, apunta en «Decisiones» qué cambias: incorporar un producto, subir un stock mínimo, "
          "buscar otro proveedor. Una o dos decisiones al mes bastan."),
]
r = 4
for n, texto in pasos:
    celda(ws, f"A{r}", n, bold=True, fill=LIME_SOFT, align="center", size=12)
    ws.merge_cells(start_row=r, start_column=2, end_row=r, end_column=9)
    c = ws.cell(row=r, column=2, value=texto)
    c.font = Font(name=FONT, size=10, color=INK)
    c.alignment = Alignment(wrap_text=True, vertical="center")
    ws.row_dimensions[r].height = 34
    r += 1

r += 1
ws.cell(row=r, column=1, value="Qué cuenta como venta perdida").font = Font(name=FONT, size=11, bold=True, color=INK)
r += 1
ws.merge_cells(start_row=r, start_column=1, end_row=r, end_column=9)
c = ws.cell(row=r, column=1, value=(
    "La plantilla suma el importe de las líneas en las que el cliente «Se fue sin nada», fue «Derivado a otra "
    "farmacia» o dejó un «Encargo» y no volvió a por él. Si le vendisteis una alternativa o recogió el encargo, "
    "esa venta cuenta como recuperada."))
c.font = Font(name=FONT, size=10, color=INK)
c.alignment = Alignment(wrap_text=True, vertical="top")
ws.row_dimensions[r].height = 44

r += 2
ws.cell(row=r, column=1, value="Así queda una línea bien rellenada (ejemplo)").font = Font(name=FONT, size=11, bold=True, color=INK)
r += 1
cabecera(ws, r, [n for n, _ in COLS[:8]])
r += 1
ejemplo = ["13/01/2027", "Protector solar 50+ infantil en spray", "Infantil", "No lo trabajamos",
           "Se fue sin nada", "No", 18.5, "Marta"]
for i, v in enumerate(ejemplo, start=1):
    c = ws.cell(row=r, column=i, value=v)
    c.font = Font(name=FONT, size=10, color=BLUE)
    c.border = box
    c.alignment = Alignment(vertical="center", wrap_text=True)
ws.cell(row=r, column=7).number_format = '#,##0.00 "€"'
ws.row_dimensions[r].height = 30

r += 2
ws.merge_cells(start_row=r, start_column=1, end_row=r, end_column=9)
c = ws.cell(row=r, column=1, value=(
    "Leyenda: amarillo = lo rellenas tú · blanco = se calcula solo, no lo toques. "
    "Funciona en Excel, Numbers y Google Sheets. No lleva macros."))
c.font = Font(name=FONT, size=9, color=MUTED)
c.alignment = Alignment(wrap_text=True)

for i, (_, ancho) in enumerate(COLS, start=1):
    ws.column_dimensions[get_column_letter(i)].width = ancho
ws.column_dimensions["A"].width = 12

# ------------------------------------------------------------------ REGISTRO
ws = wb.create_sheet("Registro")
ws.freeze_panes = f"A{R0}"
titulo(ws, "Registro de faltas",
       "Una línea por cada vez que alguien pide algo que no hay. Rellena solo las celdas amarillas.", 9)
cabecera(ws, R0 - 1, [n for n, _ in COLS])
for i, (_, ancho) in enumerate(COLS, start=1):
    ws.column_dimensions[get_column_letter(i)].width = ancho

validaciones = {
    "C": (CATEGORIAS, "Elige una categoría de la lista."),
    "D": (MOTIVOS, "Elige un motivo de la lista."),
    "E": (ACCIONES, "Elige qué hicisteis de la lista."),
    "F": (VOLVIO, "Valores admitidos: Sí, No o Pendiente."),
}
for col, (valores, msg) in validaciones.items():
    dv = DataValidation(type="list", formula1=lista(valores), allow_blank=True)
    dv.error = msg
    dv.errorTitle = "Valor no válido"
    ws.add_data_validation(dv)
    dv.add(f"{col}{R0}:{col}{R1}")

dv_fecha = DataValidation(type="date", operator="greaterThan", formula1="DATE(2020,1,1)", allow_blank=True)
dv_fecha.error = "Escribe una fecha (por ejemplo 13/01/2027)."
ws.add_data_validation(dv_fecha)
dv_fecha.add(f"A{R0}:A{R1}")

dv_imp = DataValidation(type="decimal", operator="greaterThanOrEqual", formula1="0", allow_blank=True)
dv_imp.error = "Escribe el importe en euros, sin el símbolo."
ws.add_data_validation(dv_imp)
dv_imp.add(f"G{R0}:G{R1}")

entrada = PatternFill("solid", fgColor=INPUT)
for fila in range(R0, R1 + 1):
    for col in range(1, 9):
        c = ws.cell(row=fila, column=col)
        c.fill = entrada
        c.border = box
        c.font = Font(name=FONT, size=10, color=INK)
    ws.cell(row=fila, column=1).number_format = "dd/mm/yyyy"
    ws.cell(row=fila, column=7).number_format = '#,##0.00 "€"'
    v = ws.cell(row=fila, column=9,
                value=f'=IF(B{fila}="","",COUNTIF($B${R0}:$B${R1},B{fila}))')
    v.font = Font(name=FONT, size=10, color=INK)
    v.border = box
    v.alignment = Alignment(horizontal="center")

ws.cell(row=R0 - 1, column=9).comment = Comment(
    "Cuántas veces aparece el mismo texto en «Qué pidió». Escríbelo siempre igual para que cuente bien. "
    "A partir de 3 se marca: es candidato a entrar en el surtido.", "farmapro")
ws.conditional_formatting.add(
    f"B{R0}:I{R1}",
    FormulaRule(formula=[f'AND($I{R0}<>"",$I{R0}>=3)'], fill=PatternFill("solid", fgColor=AVISO),
                font=Font(name=FONT, bold=True, color=INK)))

# ------------------------------------------------------------------- RESUMEN
ws = wb.create_sheet("Resumen")
ws.sheet_view.showGridLines = False
titulo(ws, "Resumen: qué venta se escapa y por qué",
       "Se calcula solo con lo que apuntas en «Registro». Cambia el año en la celda amarilla si lo usas más allá de 2027.", 6)
for col, ancho in zip("ABCDEF", [28, 14, 18, 16, 16, 4]):
    ws.column_dimensions[col].width = ancho

celda(ws, "A4", "Año del registro", bold=True)
celda(ws, "B4", 2027, color=BLUE, fill=INPUT, align="center")
ws["B4"].number_format = "0"

# Cifras clave
celda(ws, "A6", "Faltas apuntadas", bold=True)
celda(ws, "B6", f"=COUNTA({rango('B')})", align="center")
celda(ws, "A7", "Venta perdida (€)", bold=True)
celda(ws, "B7", "=SUM(C12:C20)", fmt='#,##0.00 "€"', align="center")
celda(ws, "A8", "Ventas recuperadas", bold=True)
celda(ws, "B8", "=IFERROR(SUMPRODUCT(D12:D20*B12:B20)/B6,0)", fmt="0%", align="center")
ws["A8"].comment = Comment("Porcentaje de faltas en las que se vendió una alternativa o el cliente recogió el encargo.", "farmapro")

# Por categoría
fila = 11
cabecera(ws, fila, ["Categoría", "Faltas", "Venta perdida (€)", "% recuperado", "Peso en la pérdida"])
for i, cat in enumerate(CATEGORIAS):
    f = fila + 1 + i
    celda(ws, f"A{f}", cat)
    celda(ws, f"B{f}", f"=COUNTIF({rango('C')},A{f})", align="center")
    perdida = (
        f'SUMIFS({rango("G")},{rango("C")},A{f},{rango("E")},"Se fue sin nada")'
        f'+SUMIFS({rango("G")},{rango("C")},A{f},{rango("E")},"Derivado a otra farmacia")'
        f'+SUMIFS({rango("G")},{rango("C")},A{f},{rango("E")},"Encargo",{rango("F")},"No")'
    )
    celda(ws, f"C{f}", "=" + perdida, fmt='#,##0.00 "€"', align="center")
    recuperado = (
        f'(COUNTIFS({rango("C")},A{f},{rango("E")},"Alternativa vendida")'
        f'+COUNTIFS({rango("C")},A{f},{rango("E")},"Encargo",{rango("F")},"Sí"))/B{f}'
    )
    celda(ws, f"D{f}", f"=IFERROR({recuperado},0)", fmt="0%", align="center")
    celda(ws, f"E{f}", f"=IFERROR(C{f}/$B$7,0)", fmt="0%", align="center")
ultima_cat = fila + len(CATEGORIAS)

# Por motivo
fila = ultima_cat + 3
ws.cell(row=fila - 1, column=1, value="Por qué falta").font = Font(name=FONT, size=11, bold=True, color=INK)
cabecera(ws, fila, ["Motivo", "Faltas", "% del total"])
for i, mot in enumerate(MOTIVOS):
    f = fila + 1 + i
    celda(ws, f"A{f}", mot)
    celda(ws, f"B{f}", f"=COUNTIF({rango('D')},A{f})", align="center")
    celda(ws, f"C{f}", f"=IFERROR(B{f}/$B$6,0)", fmt="0%", align="center")
ultima_mot = fila + len(MOTIVOS)

# Por mes
fila = ultima_mot + 3
ws.cell(row=fila - 1, column=1, value="Mes a mes").font = Font(name=FONT, size=11, bold=True, color=INK)
cabecera(ws, fila, ["Mes", "Faltas", "Se fueron sin nada"])
for i, mes in enumerate(MESES):
    f = fila + 1 + i
    desde = f"DATE($B$4,{i + 1},1)"
    hasta = f"DATE($B$4,{i + 2},1)" if i < 11 else "DATE($B$4+1,1,1)"
    celda(ws, f"A{f}", mes)
    celda(ws, f"B{f}", f'=COUNTIFS({rango("A")},">="&{desde},{rango("A")},"<"&{hasta})', align="center")
    celda(ws, f"C{f}",
          f'=COUNTIFS({rango("A")},">="&{desde},{rango("A")},"<"&{hasta},{rango("E")},"Se fue sin nada")',
          align="center")

ws.conditional_formatting.add(
    f"C12:C{ultima_cat}",
    FormulaRule(formula=[f"AND(C12>0,C12=MAX($C$12:$C${ultima_cat}))"],
                fill=PatternFill("solid", fgColor=AVISO), font=Font(name=FONT, bold=True, color=INK)))

# ---------------------------------------------------------------- DECISIONES
ws = wb.create_sheet("Decisiones")
ws.sheet_view.showGridLines = False
titulo(ws, "Decisiones del mes",
       "Lo que cambias a partir de lo que dice el resumen. Una o dos al mes; la columna de revisión es para comprobar si funcionó.", 6)
cab = [("Fecha", 12), ("Producto o categoría", 32), ("Qué decidimos", 26), ("Responsable", 16),
       ("Revisar el día", 14), ("¿Funcionó? (qué vimos)", 34)]
cabecera(ws, 4, [n for n, _ in cab])
for i, (_, ancho) in enumerate(cab, start=1):
    ws.column_dimensions[get_column_letter(i)].width = ancho
dv = DataValidation(type="list", formula1=lista(DECISIONES), allow_blank=True)
dv.error = "Elige una decisión de la lista."
ws.add_data_validation(dv)
dv.add("C5:C40")
for fila in range(5, 41):
    for col in range(1, 7):
        c = ws.cell(row=fila, column=col)
        c.fill = entrada
        c.border = box
        c.font = Font(name=FONT, size=10, color=INK)
        c.alignment = Alignment(vertical="center", wrap_text=True)
    ws.cell(row=fila, column=1).number_format = "dd/mm/yyyy"
    ws.cell(row=fila, column=5).number_format = "dd/mm/yyyy"

for hoja in wb.worksheets:
    hoja.sheet_properties.tabColor = LIME
    hoja.page_setup.orientation = "landscape"
    hoja.page_setup.fitToWidth = 1
    hoja.page_setup.fitToHeight = 0
    hoja.sheet_properties.pageSetUpPr.fitToPage = True

wb.active = 0
wb.save(sys.argv[1])
print("ok", sys.argv[1])
